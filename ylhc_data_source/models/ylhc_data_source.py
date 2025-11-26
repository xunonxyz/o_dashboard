# -*- coding: utf-8 -*-

from odoo import models, fields, _, api, tools, exceptions
import logging
import requests
import json

_logger = logging.getLogger(__name__)

default_python_code = '''
# use the result var to get the data
# write your code here, and assign your data to result
result = [
    {"product": "Matcha Latte", "2015": 43.3, "2016": 85.8, "2017": 93.7},
    {"product": "Milk Tea", "2015": 83.1, "2016": 73.4, "2017": 55.1},
    {"product": "Cheese Cocoa", "2015": 86.4, "2016": 65.2, "2017": 82.5},
    {"product": "Walnut Brownie", "2015": 72.4, "2016": 53.9, "2017": 39.1}
]
'''

default_json_code = '''
[
    {"product": "Matcha Latte", "2015": 43.3, "2016": 85.8, "2017": 93.7},
    {"product": "Milk Tea", "2015": 83.1, "2016": 73.4, "2017": 55.1},
    {"product": "Cheese Cocoa", "2015": 86.4, "2016": 65.2, "2017": 82.5},
    {"product": "Walnut Brownie", "2015": 72.4, "2016": 53.9, "2017": 39.1}
]
'''

default_sql_code = '''
select id from res_partner group by city order by count('id') desc limit 10
'''


class YlhcDataSource(models.Model):
    '''
    Ylhc Dashboard Data Source
    '''
    _name = 'ylhc_dashboard.data_source'
    _inherit = ['ylhc_dashboard.data_source_base']
    _description = 'Ylhc Dashboard Data Source'
    _rec_name = 'data_source_name'

    name = fields.Char(string='Name')
    data_source_name = fields.Char(string='Data Source Name')
    is_inner_data_source = fields.Boolean(string='Inner Data Source', default=False)
    sequence = fields.Integer(string='Sequence')

    active = fields.Boolean(
        string='active',
        default=True)

    default_sql = fields.Text(
        string='Default SQL')

    default_code = fields.Text(
        string='Default Code')

    default_json = fields.Text(
        string='Default JSON')

    # data source type
    data_source_type_id = fields.Many2one(
        string='Data Source',
        comodel_name='ylhc_dashboard.data_source_type',
        required=True,
        default=lambda self: self.env.ref('ylhc_dashboard_base.data_source_model'))

    data_source_type_name = fields.Char(
        string='Source Type Name', 
        related='data_source_type_id.code')

    # 1. Get data from model
    model_id = fields.Many2one(
        string='Model', 
        comodel_name='ir.model', 
        domain=[
            ('transient', '=', False), 
            ('model', 'not in', ['Unknown', 'Base', '_unknown', 'base']), 
            ('model', 'not like', 'Tests%'), 
            ('model', 'not like', '%.mixin%'),
        ])

    domain = fields.Text(string='Domain', default='[]')
    context = fields.Text(string='Context', default='{}')
    model_name = fields.Char(string='Model Name', related='model_id.model', readonly=True)

    # Do not name it as fields, because it will conflict with the fields module
    model_field_ids = fields.One2many(
        string='Model Fields', 
        comodel_name='ylhc_dashboard.field_info',
        inverse_name='data_source_id',
        copy=True)

    has_time_field = fields.Boolean(
        string='Has Time Fields',
        compute='_compute_has_time_field')
    
    parameter_ids = fields.One2many(
        string='Parameters',
        comodel_name='ylhc_dashboard.parameter',
        inverse_name='data_source_id')

    @api.depends('data_source_field_ids')
    def _compute_has_time_field(self):
        """Compute whether the data source has time fields"""
        for record in self:
            record.has_time_field = bool(
                record.data_source_field_ids.filtered(lambda x: x.show_time))
    
    data_source_field_ids = fields.One2many(
        string='Raw Fields', 
        comodel_name='ylhc_dashboard.data_source_field',
        inverse_name='data_source_id',
        copy=True)

    category_field = fields.Many2one(
        string='Category Field',
        comodel_name='ylhc_dashboard.data_source_field',
        domain="[('data_source_id', '=', id)]",
        copy=True)

    # Compute has multi group by
    multi_group_by = fields.Boolean(
        string='Multi Group By',
        compute='_compute_multi_group_by')

    group_by_info_ids = fields.One2many(
        string='Group By',
        comodel_name='ylhc_dashboard.group_by_info',
        inverse_name='data_source_id',
        copy=True)

    has_group_by = fields.Boolean(
        string='Has Group By',
        compute='_compute_has_group_by')

    def _compute_has_group_by(self):
        for record in self:
            record.has_group_by = bool(record.group_by_info_ids)
    
    order_by_info_ids = fields.One2many(
        string='Order By', 
        comodel_name='ylhc_dashboard.order_by_info',
        inverse_name='data_source_id',
        copy=True)

    limit = fields.Integer(string='Limit', default=0)

    # 2. RPC method
    method = fields.Char(string='Method')
    
    # 3. Get data from sql
    sql = fields.Text(
        string='Sql', 
        default=default_sql_code,
        help="User can use custom sql to get datas")
    
    # SQL external database connection configuration
    use_external_data_source = fields.Boolean(
        string='Use External Database',
        help='Whether to use external database connection'
    )

    database_connection_id = fields.Many2one(
        comodel_name='ylhc.database.connection',
        string='Database Connection',
        help='External database connection for SQL queries (leave empty to use Odoo database)'
    )

    # 4. Get data from record
    res_id = fields.Integer(string='Res Id')

    # 5. Get data from json
    json_data_format = fields.Selection(
        string='Json Data Format',
        selection=[('key_val', 'Key & Val'), ('dimensions_datas', 'Dimensions & Datas')],
        default='key_val')
    json_data = fields.Text(string='Json Data', default=default_json_code)

    # 6. Get data from python code
    python_code = fields.Text(string='Python Code')
    
    # 7. HTTP data source configuration
    http_url = fields.Char(
        string='HTTP URL',
        help='URL for HTTP request'
    )
    
    http_method = fields.Selection(
        selection=[
            ('GET', 'GET'),
            ('POST', 'POST'),
            ('PUT', 'PUT'),
            ('DELETE', 'DELETE'),
            ('PATCH', 'PATCH'),
        ],
        string='HTTP Method',
        default='GET',
        help='HTTP request method'
    )
    
    http_auth_type = fields.Selection(
        selection=[
            ('none', 'No Authentication'),
            ('basic', 'Basic Auth'),
            ('bearer', 'Bearer Token'),
            ('api_key', 'API Key'),
            ('custom', 'Custom Header'),
        ],
        string='Authentication Type',
        default='none',
        help='HTTP authentication method'
    )
    
    http_auth_username = fields.Char(
        string='Username',
        help='Username for Basic Auth'
    )
    
    http_auth_password = fields.Char(
        string='Password',
        help='Password for Basic Auth'
    )
    
    http_auth_token = fields.Char(
        string='Token',
        help='Bearer token or API key value'
    )
    
    http_auth_header_name = fields.Char(
        string='Auth Header Name',
        default='Authorization',
        help='Custom authentication header name (e.g., X-API-Key)'
    )
    
    http_auth_header_value = fields.Char(
        string='Auth Header Value',
        help='Custom authentication header value'
    )
    
    http_headers = fields.Text(
        string='HTTP Headers',
        default='{}',
        help='HTTP request headers (JSON object)'
    )
    
    http_params = fields.Text(
        string='HTTP Parameters',
        default='{}',
        help='HTTP request parameters (JSON object)'
    )
    
    http_body = fields.Text(
        string='HTTP Body',
        help='HTTP request body (JSON or text)'
    )
    
    http_timeout = fields.Integer(
        string='HTTP Timeout (seconds)',
        default=30,
        help='Request timeout in seconds'
    )
    
    http_response_type = fields.Selection(
        selection=[
            ('json', 'JSON'),
            ('text', 'Text'),
            ('xml', 'XML'),
        ],
        string='Response Type',
        default='json',
        help='Expected response type'
    )
    
    http_response_path = fields.Char(
        string='Response Data Path',
        help='JSON path to extract data from response (e.g., data.items)'
    )

    # 8. Result type
    result_type_id = fields.Many2one(
        string='Result Type',
        comodel_name='ylhc_dashboard.result_type',
        default=lambda self: self.env.ref('ylhc_dashboard_base.result_type_standard').id)

    result_type_name = fields.Char(
        string='Result Type Name',
        related='result_type_id.name')

    fake_field = fields.Text(
        string='Fake Field', help='This field is used to trigger onchange event')

    search_info = fields.Text(
        string='Search Info',
        help='This field is used to store search info')
    
    fields_as_category = fields.Boolean(
        string='Field Name As X axis (Category)',
        default=False,
        help='This field is used to indicate whether the field is a category or not')

    fetch_previous_data = fields.Boolean(
        string='Fetch Previous Data',
        default=False,
        help='This field is used to indicate whether to fetch previous data or not')
    
    last_result = fields.Text(string='Last Result')
    description = fields.Text(string='Description')

    # for preview
    last_result = fields.Text(string='Last Result')
    fake_field = fields.Text(string='Fake Field')
    preview_background_color = fields.Char(string='Preview Background Color')
    result_type_domain_ids = fields.Many2many(
        comodel_name='ylhc_dashboard.result_type',
        string='Result Type Domain',
        compute='_compute_result_type_domain_ids')

    share = fields.Boolean(
        string='Share', 
        default=False,
        help="Share this data source with other users")

    @api.depends('data_source_type_name', 'group_by_info_ids', 'data_source_field_ids.group_by')
    def _compute_multi_group_by(self):
        """Compute whether multiple group by fields are configured"""
        for record in self:
            if record.data_source_type_name == 'model':
                record.multi_group_by = len(record.group_by_info_ids) > 1
            else:
                record.multi_group_by = len(record.data_source_field_ids.filtered(lambda x: x.group_by)) > 1

    @api.depends('supported_data_source_type_ids')
    def _compute_data_source_type_domain_ids(self):
        for record in self:
            if record.supported_data_source_type_ids:
                record.data_source_type_domain_ids = record.supported_data_source_type_ids.ids
            else:
                record.data_source_type_domain_ids = self._get_data_source_types()

    @tools.ormcache()
    def _get_data_source_types(self):
        """Get all available data source types"""
        return self.env['ylhc_dashboard.data_source_type'].search([]).ids

    @tools.ormcache()
    def _get_result_types(self):
        return self.env['ylhc_dashboard.result_type'].search([]).ids
    
    @api.constrains('http_headers', 'http_params', 'http_body')
    def _check_http_params(self):
        """Validate HTTP parameters format"""
        for record in self:
            if record.http_headers:
                try:
                    json.loads(record.http_headers)
                except Exception as e:
                    raise exceptions.ValidationError(
                        _('Invalid HTTP headers: %s') % str(e)
                    )
            if record.http_params:
                try:
                    json.loads(record.http_params)
                except Exception as e:
                    raise exceptions.ValidationError(
                        _('Invalid HTTP parameters: %s') % str(e)
                    )
            if record.http_body and record.http_body.strip():
                try:
                    json.loads(record.http_body)
                except:
                    # Body can be text, not necessarily JSON
                    pass

    def export_data_source(self):
        """Export data source configuration"""
        self.ensure_one()

        data = self.copy_data()[0]
        data['data_source_type'] = self.data_source_type_name
        data['result_type'] = self.result_type_name
        data['model'] = self.model_id.model if self.model_id else False
        data['model_fields'] = self.model_field_ids.export_field_infos()
        data['data_source_fields'] = self.data_source_field_ids.export_data_source_field_infos()
        data['group_by_infos'] = self.group_by_info_ids.export_group_by_infos()
        data['order_by_infos'] = self.order_by_info_ids.export_order_by_infos()

        # External database connection
        if self.database_connection_id:
            data['database_connection'] = self.database_connection_id.name
        
        # HTTP configuration
        if self.data_source_type_name == 'http':
            data['http_config'] = {
                'url': self.http_url,
                'method': self.http_method,
                'auth_type': self.http_auth_type,
                'headers': self.http_headers,
                'params': self.http_params,
                'timeout': self.http_timeout,
                'response_type': self.http_response_type,
                'response_path': self.http_response_path,
            }
        
        # Drill configuration
        if hasattr(self, 'drill_field_id') and self.drill_field_id:
            data['drill_field'] = self.drill_field_id.name
        
        # Link configuration
        if hasattr(self, 'link_to_config_id') and self.link_to_config_id:
            data['link_to_config'] = self.link_to_config_id.config_name
        
        if hasattr(self, 'link_action_field_id') and self.link_action_field_id:
            data['link_action_field'] = self.link_action_field_id.name

        return data

    def import_data_source(self, info):
        """Import data source configuration"""
        vals = {
            **info
        }

        data_source_type = self.env['ylhc_dashboard.data_source_type'].search(
            [('code', '=', info['data_source_type'])])
        vals['data_source_type_id'] = data_source_type.id or self.env.ref(
            'ylhc_dashboard.data_source_model').id
        del vals['data_source_type']

        result_type = self.env['ylhc_dashboard.result_type'].search(
            [('name', '=', info['result_type'])])
        vals['result_type_id'] = result_type.id
        del vals['result_type']

        # Model
        model_name = info.get('model')
        if model_name:
            model = self.env['ir.model'].sudo().search([('model', '=', model_name)])
            if not model:
                raise exceptions.ValidationError(_('Model %s not found') % model_name)
            vals['model_id'] = model.id
        del vals['model']

        # Model fields infos
        model_field_infos = info.get('model_fields', [])
        if model_field_infos:
            model_field_ids = self.env['ylhc_dashboard.field_info'].import_field_infos(model_field_infos)
            vals['model_field_ids'] = [(6, 0, model_field_ids.ids)]

        if 'model_fields' in vals:
            del vals['model_fields']

        # Raw fields infos
        data_source_fields = info.get('data_source_fields', [])
        if data_source_fields:
            data_source_field_ids = self.env['ylhc_dashboard.data_source_field'].import_raw_field_infos(data_source_fields)
            vals['data_source_field_ids'] = [(6, 0, data_source_field_ids.ids)]
            del vals['data_source_fields']
        
        if 'data_source_fields' in vals:
            del vals['data_source_fields']

        # Group by infos
        group_by_infos = info.get('group_by_info', [])
        if group_by_infos:
            group_by_infos = self.env['ylhc_dashboard.group_by_info'].import_group_by_infos(group_by_infos)
            vals['group_by_info_ids'] = [(6, 0, group_by_infos.ids)]

        if 'group_by_infos' in vals:
            del vals['group_by_infos']

        # Order by infos
        order_by_info_ids = info.get('order_by_infos', [])
        if order_by_info_ids:
            order_by_fields = self.env['ylhc_dashboard.order_by_info'].import_order_by_infos(order_by_info_ids)
            vals['order_by_info_ids'] = [(6, 0, order_by_fields.ids)]

        if 'order_by_infos' in vals:
            del vals['order_by_infos']
        
        # Drill
        if info.get('model'):
            drill_field_name = info.get('drill_field')
            if drill_field_name:
                drill_field = self.env['ir.model.fields'].sudo().search([('model_id', '=', info['model']), ('name', '=', drill_field_name)])
                if not drill_field:
                    raise exceptions.ValidationError(_('Drill Field %s not found') % drill_field_name)
                vals['drill_field'] = drill_field.id

            # Link to config
            link_to_config_name = info.get('link_to_config')
            if link_to_config_name:
                link_to_config = self.env['ylhc_dashboard.any_config'].sudo().search([('config_name', '=', link_to_config_name), ('dashboard_id', '=', self.dashboard_id.id)])
                if not link_to_config:
                    raise exceptions.ValidationError(_('Link To Config %s not found') % link_to_config_name)
                vals['link_to_config_id'] = link_to_config.id

            # Link action field
            link_action_field_name = info.get('link_action_field')
            if link_action_field_name:
                link_action_field = self.env['ir.model.fields'].sudo().search([('model_id', '=', info['model']), ('name', '=', link_action_field_name)])
                if not link_action_field:
                    raise exceptions.ValidationError(_('Link Action Field %s not found') % link_action_field_name)
                vals['link_action_field_id'] = link_action_field.id

        if 'drill_field' in vals:
            del vals['drill_field']

        if 'link_to_config' in vals:
            del vals['link_to_config']

        if 'link_action_field' in vals:
            del vals['link_action_field']
        
        # External database connection
        database_connection_name = info.get('database_connection')
        if database_connection_name:
            database_connection = self.env['ylhc.database.connection'].sudo().search(
                [('name', '=', database_connection_name)], limit=1
            )
            if database_connection:
                vals['database_connection_id'] = database_connection.id
        
        if 'database_connection' in vals:
            del vals['database_connection']
        
        # HTTP configuration
        http_config = info.get('http_config')
        if http_config and isinstance(http_config, dict):
            vals.update({
                'http_url': http_config.get('url'),
                'http_method': http_config.get('method', 'GET'),
                'http_auth_type': http_config.get('auth_type', 'none'),
                'http_headers': http_config.get('headers', '{}'),
                'http_params': http_config.get('params', '{}'),
                'http_timeout': http_config.get('timeout', 30),
                'http_response_type': http_config.get('response_type', 'json'),
                'http_response_path': http_config.get('response_path'),
            })
        
        if 'http_config' in vals:
            del vals['http_config']

        record = self.create(vals)
        return record
    
    def _compute_result_type_domain_ids(self):
        for record in self:
            record.result_type_domain_ids = self._get_result_types()