
# -*- coding: utf-8 -*-

from odoo import models, fields, api


class YlhcDashboardDataSourceField(models.Model):
    '''
    Data Source Raw Field Info
    '''
    _name = 'ylhc_dashboard.data_source_field'
    _description = 'Raw Field Info'
    _inherit = 'ylhc_dashboard.field_info_base'
    _order = 'sequence'

    name = fields.Char(string='Field Name', related='field_name')
    sequence = fields.Integer(string='Sequence')
    data_source_id = fields.Many2one(
        'ylhc_dashboard.data_source', 
        string='Data Source Mixin')
        
    alias = fields.Char(string='Alias')
    measure = fields.Boolean(string='Measure', default=False)
    category = fields.Boolean(string='Category (X axis)', default=False)
    group_by = fields.Boolean(string='Group By', default=False)

    affect_by_global = fields.Boolean(
        string='Affect By Global', 
        default=True)
    
    search_key = fields.Char(
        string='Search Key',
        help="use for search key in search view")

    column_arggregation = fields.Selection(
        string='Column Arggregation',
        selection=[
            ('sum', 'Sum'), 
            ('avg', 'Average'), 
            ('count', 'Count'),
            ('min', 'Min'), 
            ('max', 'Max')],
        default=False)
    
    field_type = fields.Selection(
        string='Field Type',
        selection=[
            ('char', 'Char'), 
            ('integer', 'Integer'),
            ('float', 'Float'),
            ('date', 'Date'), 
            ('datetime', 'Datetime'), 
            ('boolean', 'Boolean'), 
            ('binary', 'Binary'), 
            ('array', 'Array'),
            ('other', 'Other')],
        default=False)

    supported_series_type_ids = fields.Many2many(
        string='Supported Series Types',
        comodel_name='ylhc_dashboard.series_type',
        relation='ylhc_dashboard_raw_field_info_series_type_rel',
        column1='raw_field_info_id',
        column2='series_type_id')
    
    series_type_id = fields.Many2one(
        string='Series Type',
        comodel_name='ylhc_dashboard.series_type',
        ondelete='set null',
        domain="[('id', 'in', supported_series_type_ids)]",
        copy=True)
    
    series_type_name = fields.Char(
        string='Series Type Name', 
        related='series_type_id.name')

    field_description = fields.Char(
        string='description', 
        readonly=True)

    @api.onchange('category')
    def _onchange_category(self):
        if self.category:
            self.measure = False
            self.show_measure = False

    @api.onchange('measure')
    def _onchange_measure(self):
        if self.measure:
            self.category = False
            self.show_category = False

    @api.depends('column_arggregation')
    def _compute_bottomCalc(self):
        for record in self:
            if record.column_arggregation:
                record.bottomCalc = record.column_arggregation
            else:
                record.bottomCalc = False

    @api.depends('field_name', 'column_arggregation')
    def _compute_full_name(self):
        """Override to use field_name and column_arggregation"""
        for record in self:
            if record.field_name and record.column_arggregation:
                record.full_name = '%s:%s' % (record.field_name, record.column_arggregation)
            else:
                record.full_name = record.field_name

    @api.depends('field_type')
    def _compute_show_time(self):
        """Override base method to check 'field_type' field for data source field"""
        for record in self:
            if record.field_type in ['date', 'datetime']:
                record.show_time = True
                record.show_compare_with_last_period = True
                record.show_get_last_period = True
            else:
                record.show_time = False
                record.show_compare_with_last_period = False
                record.show_get_last_period = False

    def _get_field_type(self, record):
        """Override base method to use 'field_type' field"""
        return record.field_type

    def _get_field_name(self, record):
        """Override base method to use 'field_name' field"""
        return record.field_name

    def export_raw_field_info(self):
        data = self.copy_data()[0]
        data.update({
            'series_type': self.series_type_id.name if self.series_type_id else False,
        })
        return data

    def export_data_source_field_infos(self):
        return [raw_field_info.export_raw_field_info() for raw_field_info in self]

    @api.model
    def import_raw_field_infos(self, raw_field_infos):
        """
        :param raw_field_infos: list of dict
        :return: self
        """
        for info in raw_field_infos:
            series_type = info.get('series_type')
            if series_type:
                series_type = self.env['ylhc_dashboard.series_type'].search(
                    [('name', '=', series_type)])
                info['series_type_id'] = series_type.id
            del info['series_type']
        return self.create(raw_field_infos)
    
    @api.depends('supported_series_type_ids')
    def _compute_series_type_domain_ids(self):
        for record in self:
            record.series_type_domain_ids = record.supported_series_type_ids.ids or []

    @api.onchange('field_name')
    def _onchange_name(self):
        if not self.alias:
            self.alias = self.field_name
        if self.field_name == 'id' and not self.hidden:
            self.hidden = True

    @api.depends('field_type')
    def _compute_aggregation_dommain_id(self):
        """Override base method to handle Odoo model field aggregation"""
        for record in self:
            if not record.field_type:
                record.aggregation_domain_ids = []
                
            field_type = record.field_type
            if field_type in ['integer', 'float', 'monetary']:
                record.aggregation_domain_ids = self.env[
                    'ylhc_dashboard.aggregation_type'].search([])
            elif field_type in ['boolean']:
                record.aggregation_domain_ids = self.env[
                    'ylhc_dashboard.aggregation_type'].search([('name', 'in', ['count', 'bool_and', 'bool_or', 'every'])])
            elif field_type in ['date', 'datetime']:
                record.aggregation_domain_ids = self.env[
                    'ylhc_dashboard.aggregation_type'].search([('name', 'in', ['count', 'min', 'max'])])
            else:
                record.aggregation_domain_ids = self.env[
                    'ylhc_dashboard.aggregation_type'].search([('name', '=', 'count')])

            # Setup aggregation from model field definition
            if record.data_source_id and record.data_source_id.model_id:
                model = self.env[record.data_source_id.model_id.model]
                fields_dict = model._fields
                if record.field_name in fields_dict:
                    field = fields_dict[record.field_name]
                    aggregator = getattr(field, 'aggregator', None)
                    if aggregator:
                        record.aggregation = self.env['ylhc_dashboard.aggregation_type'].search(
                            [('name', '=', aggregator)])
