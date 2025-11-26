
# -*- coding: utf-8 -*-

from odoo import models, fields, api, exceptions, _


class YlhcDashboardFieldInfo(models.Model):
    '''
    Field Info
    '''
    _name = 'ylhc_dashboard.field_info'
    _description = 'Ylhc Dashboard Field Info'
    _inherit = 'ylhc_dashboard.field_info_base'
    _order = 'sequence, id'

    sequence = fields.Integer(string='sequence')
    
    data_source_id = fields.Many2one(
        string='Data Source', 
        comodel_name='ylhc_dashboard.data_source')

    field_id = fields.Many2one(
        string='Field',
        comodel_name='ir.model.fields')

    title = fields.Char(
        string='title', 
        related='field_id.field_description', 
        readonly=True)
    
    field_name = fields.Char(
        string='Name', 
        related='field_id.name', 
        readonly=True)
    
    field_type = fields.Selection(
        string='type', 
        related='field_id.ttype', 
        readonly=True, 
        help="use for front compute")
    
    field_description = fields.Char(
        string='description', 
        related='field_id.field_description', 
        readonly=True)

    date_range_name = fields.Char(
        string='Date Range Name',
        default='Last Period',
        related='datetime_range.range_type')

    @api.depends('field_id')
    def _compute_show_time(self):
        """Override base method to check field_id.ttype"""
        for record in self:
            if record.field_id and record.field_id.ttype in ['date', 'datetime']:
                record.show_time = True
            else:
                record.show_time = False

    @api.depends('field_id')
    def _compute_show_compare_with_last_period(self):
        """
        Override base method - just time field can compare with last period
        """
        for record in self:
            if record.field_id and record.field_id.ttype in ['date', 'datetime']:
                record.show_compare_with_last_period = True
                record.show_get_last_period = True
            else:
                record.show_compare_with_last_period = False
                record.show_get_last_period = False

    @api.depends('field_id')
    def _compute_aggregation_dommain_id(self):
        """Override base method to handle Odoo model field aggregation"""
        for record in self:
            
            if not record.field_id:
                record.aggregation_domain_ids = []
                
            field_type = record.field_id.ttype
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
                if record.field_id.name in fields_dict:
                    field = fields_dict[record.field_id.name]
                    aggregator = getattr(field, 'aggregator', None)
                    if aggregator:
                        record.aggregation = self.env['ylhc_dashboard.aggregation_type'].search(
                            [('name', '=', aggregator)])

    @api.onchange('field_id', 'aggregation')
    def _onchange_full_name(self):
        """Trigger full name recompute"""
        self._compute_full_name()

    def _compute_full_name(self):
        """Override base method to use field_id"""
        for record in self:
            if record.field_id:
                if record.aggregation:
                    record.full_name = record.field_id.name + ':' + record.aggregation.name
                else:
                    record.full_name = record.field_id.name
            else:
                record.full_name = False

    def _get_field_type(self, record):
        """Override base method to use field_id.ttype"""
        if record.field_id:
            return record.field_id.ttype
        return None

    def _get_field_name(self, record):
        """Override base method to use field_id.name"""
        if record.field_id:
            return record.field_id.name
        return None

    def export_field_info(self):
        """
        export field info
        """ 
        self.ensure_one()
        model = self.field_id.model_id.model

        data = self.copy_data()[0]
        data.update({
            'model': model,
            'field': self.field_id.name,
            'aggregation': self.aggregation.name if self.aggregation else False,
            'start_time': self.start_time.strftime('%Y-%m-%d %H:%M:%S') if self.start_time else False,
            'end_time': self.end_time.strftime('%Y-%m-%d %H:%M:%S') if self.end_time else False,
            'datetime_range': self.datetime_range.range_type if self.datetime_range else False,
        })
        
        return data

    @api.onchange('field_id', 'type')
    def _onchange_aggregation_dommain_id(self):
        """Trigger aggregation domain recompute on field change"""
        self._compute_aggregation_dommain_id()

    @api.depends('field_id', 'aggregation', 'field_name')
    def _compute_full_name(self):
        """Compute full name based on field and aggregation"""
        for record in self:
            field_name = self._get_field_name(record)
            if field_name:
                if record.aggregation:
                    record.full_name = field_name + ':' + record.aggregation.name
                else:
                    record.full_name = field_name
            else:
                record.full_name = False

    def export_field_infos(self):
        """
        export field infos
        """
        return [field.export_field_info() for field in self]

    def import_field_info(self, info):
        """
        create for export info
        """
        model_name = info['model']
        model = self.env['ir.model'].sudo().search([('model', '=', model_name)])
        if not model:
            raise exceptions.ValidationError(
                _('Model %s not found') % model_name)
        field = self.env['ir.model.fields'].sudo().search(
            [('model_id', '=', model.id), ('name', '=', info['field'])])
        if not field:
            raise exceptions.ValidationError(
                _('Field %s not found') % info['field'])

        aggregation = self.env['ylhc_dashboard.aggregation_type'].search(
            [('name', '=', info['aggregation'])])
        
        datetime_range = self.env['ylhc_dashboard.datetime_range'].search(
            [('range_type', '=', info['datetime_range'])])
        
        vals = {
            **info,
        }
        del vals['model']
        del vals['field']
        del vals['aggregation']
        del vals['datetime_range']

        vals.update({
            'field_id': field.id,
            'aggregation': aggregation.id,
            'datetime_range': datetime_range.id,
        })
        return self.create(vals)

    def import_field_infos(self, infos):
        """
        create for export infos
        """
        records = self.env['ylhc_dashboard.field_info']
        for info in infos:
            records += self.import_field_info(info)
        return records
