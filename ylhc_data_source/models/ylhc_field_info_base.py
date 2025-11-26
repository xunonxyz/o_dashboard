# -*- coding: utf-8 -*-

from odoo import models, fields, api


class YlhcDashboardFieldInfoBase(models.AbstractModel):
    '''
    Base model for field info (Abstract)
    '''
    _name = 'ylhc_dashboard.field_info_base'
    _description = 'Ylhc Dashboard Field Info Base'

    field_name = fields.Char(string='Field Name')
    # Basic field info
    full_name = fields.Char(string='Full Name', compute='_compute_full_name')
    sequence = fields.Integer(string='Sequence', default=10)

    # Display flags
    show_measure = fields.Boolean(string='Show Measure', default=False)
    show_time = fields.Boolean(string='Show Time', compute='_compute_show_time')
    show_category = fields.Boolean(string='Show Category', default=False)
    show_group_by = fields.Boolean(string='Show Group By', default=False)

    # Time range fields, for custom time range
    start_time = fields.Datetime(string='Start Time')
    end_time = fields.Datetime(string='End Time')

    datetime_range = fields.Many2one(
        string='Datetime Range',
        comodel_name='ylhc_dashboard.datetime_range')
    
    # Relative To
    relative_to = fields.Char(
        string='Relative To',
        default='$today')
    
    # Computed time range fields
    range_start_time = fields.Datetime(
        string='Range Start Time',
        compute='_compute_previous')

    range_end_time = fields.Datetime(
        string='Range End Time',
        compute='_compute_previous')
    
    previous_start_time = fields.Datetime(
        string='Previous Start Time',
        compute='_compute_previous')
    
    previous_end_time = fields.Datetime(
        string='Previous End Time',
        compute='_compute_previous')

    # Aggregation fields
    aggregation_domain_ids = fields.One2many(
        string='Aggregation Domain Ids',
        compute='_compute_aggregation_dommain_id',
        comodel_name='ylhc_dashboard.aggregation_type')

    aggregation = fields.Many2one(
        string='Group Aggregation',
        comodel_name='ylhc_dashboard.aggregation_type',
        domain="[('id', 'in', aggregation_domain_ids)]",
        help="Just when there has group by field")

    column_agregation = fields.Many2one(
        string='Column Aggregation',
        comodel_name='ylhc_dashboard.aggregation_type',
        default=lambda self: self.env['ylhc_dashboard.aggregation_type'].search([('name', '=', 'count')]),
        domain="[('id', 'in', aggregation_domain_ids)]")

    # Period comparison fields
    compare_with_last_period = fields.Boolean(
        string='Compare With Last Period',
        default=False)
    
    show_compare_with_last_period = fields.Boolean(
        string='Show Compare With Last Period',
        compute='_compute_show_compare_with_last_period')
    
    get_last_period = fields.Boolean(
        string='Get Last Period',
        default=False)
    
    show_get_last_period = fields.Boolean(
        string='Show Get Last Period',
        compute='_compute_show_compare_with_last_period')

    # Status fields
    hidden = fields.Boolean(string='Hide', default=False)
    invalid = fields.Boolean(string='Invalid', default=False)

    def _compute_show_time(self):
        """Compute show_time flag based on field type"""
        for record in self:
            record.show_time = self._is_date_time_type(record)

    def _setup_aggregation(self, record):
        """Setup aggregation for the record - override in subclasses if needed"""
        pass

    @api.depends('datetime_range', 'get_last_period')
    def _compute_previous(self):
        """
        compute previous start time and end time
        """
        for record in self:
            if record.datetime_range and record.datetime_range.range_type != 'custom':
                if record.get_last_period:
                    record.range_start_time = record.datetime_range.previous_start_time
                    record.range_end_time = record.datetime_range.previous_end_time
                    record.previous_start_time = record.datetime_range.previous_start_time
                    record.previous_end_time = record.datetime_range.previous_end_time
                    record.start_time = record.datetime_range.previous_start_time
                    record.end_time = record.datetime_range.previous_end_time
                else:
                    record.range_start_time = record.datetime_range.start_time
                    record.range_end_time = record.datetime_range.end_time
                    record.previous_start_time = record.datetime_range.previous_start_time
                    record.previous_end_time = record.datetime_range.previous_end_time
                    record.start_time = record.datetime_range.start_time
                    record.end_time = record.datetime_range.end_time
            else:
                record.range_start_time = False
                record.range_end_time = False
                record.previous_start_time = False
                record.previous_end_time = False

    @api.onchange('datetime_range', 'get_last_period')
    def _onchange_previous(self):
        """
        onchange previous start time and end time
        """
        self._compute_previous()

    # Helper methods for subclasses to override
    def _get_field_type(self, record):
        """Get field type from record - override in subclasses"""
        if hasattr(record, 'field_id') and record.field_id:
            return record.field_id.ttype
        elif hasattr(record, 'type'):
            return record.type
        return None

    def _is_date_time_type(self, record):
        """Check if field is date/datetime type"""
        field_type = self._get_field_type(record)
        return field_type in ['date', 'datetime']

    def _get_field_name(self, record):
        """Get field name from record - override in subclasses"""
        if hasattr(record, 'field_id') and record.field_id:
            return record.field_id.name
        elif hasattr(record, 'field_name'):
            return record.field_name
        elif hasattr(record, 'name'):
            return record.name
        return None
