# -*- coding: utf-8 -*-

from odoo import models, api, exceptions, _, tools
import json5, json
from odoo.tools.safe_eval import safe_eval, datetime, time, wrap_module
from odoo.osv import expression
from .ylhc_utils import convert_domain_str_to_domain
from box import Box
import pendulum
import copy
import re
import inspect
import logging

_logger = logging.getLogger(__name__)

default_json_data_key_val = """
[
      {"product": "Matcha Latte", "2015": 43.3, "2016": 85.8, "2017": 93.7},
      {"product": "Milk Tea", "2015": 83.1, "2016": 73.4, "2017": 55.1},
      {"product": "Cheese Cocoa", "2015": 86.4, "2016": 65.2, "2017": 82.5},
      {"product": "Walnut Brownie", "2015": 72.4, "2016": 53.9, "2017": 39.1}
]
"""

default_json_data_dimensions_datas = """
[
    ['product', '2015', '2016', '2017'],
    ['Matcha Latte', 43.3, 85.8, 93.7],
    ['Milk Tea', 83.1, 73.4, 55.1],
    ['Cheese Cocoa', 86.4, 65.2, 82.5],
    ['Walnut Brownie', 72.4, 53.9, 39.1]
]
"""

class YlhcDataSourceBase(models.AbstractModel):
    '''
    Ylhc Dashboard Data Source 
    '''
    _name = 'ylhc_dashboard.data_source_base'
    _description = 'Data Source Base'

    @api.model
    def get_data_from_sql(self, sql, extra_context = {}, get_field_infos = True):
        """
        get data from sql
        """
        if not sql:
            return {
                'datas': [],
                'field_infos': [],
            }
    
        # get data from sql
        try:
            eval_context = self._get_eval_context()
            eval_context.update(extra_context)
            if 'params' in eval_context:
                eval_context['params'] = Box(eval_context.get('params', {}))

            # Execute sql as format string to support dynamic variable substitution
            try:
                sql = sql.format(**eval_context)
            except Exception as e:
                return {
                    'datas': [],
                    'field_infos': [],
                    'error': 'Sql Error: %s' % e
                }
                
            sql = sql.strip()
            if not sql:
                raise exceptions.ValidationError(_('Sql Error: %s') % 'Sql is empty !!!')

            # Execute SQL query with external database or default Odoo database
            if self.use_external_data_source and self.database_connection_id:
                # Use external database connection
                connection = self.database_connection_id
                datas = connection.execute_query(sql)
                # Get field infos from external database using its type
                db_type_mapping = self._get_db_type_mapping_by_type(connection.database_type)
                field_infos = self._build_field_infos(datas, db_type_mapping)
            else:
                # Use default Odoo database
                self.env.cr.execute(sql)
                datas = self.env.cr.dictfetchall()
                # Get field infos from Odoo database
                db_type_mapping = self._get_db_type_mapping()
                field_infos = []
                for field in self.env.cr.description:
                    field_type = db_type_mapping.get(field[1], 'other')
                    field_infos.append({
                        'name': field[0],
                        'field_name': field[0],
                        'field': field[0],
                        'title': field[0],
                        'field_type': field_type,
                    })
        except Exception as e:
            raise exceptions.ValidationError(_('Sql Error: %s') % e)

        return {
            'datas': datas,
            'field_infos': field_infos,
        }

    def _get_db_type_mapping(self):
        """
        Get database type mapping for Odoo default database.
        Supports PostgreSQL (default for Odoo).
        """
        # Odoo uses PostgreSQL by default
        return {
            # Numeric types
            16: 'boolean',      # bool
            20: 'integer',      # bigint
            21: 'integer',      # smallint
            23: 'integer',      # integer
            700: 'float',       # real
            701: 'float',       # double precision
            1700: 'float',      # numeric
            # String types
            25: 'text',         # text
            1043: 'char',       # character
            1042: 'char',       # character varying (varchar)
            # Date/Time types
            1082: 'date',       # date
            1083: 'time',       # time without time zone
            1114: 'datetime',   # timestamp without time zone
            1184: 'datetime',   # timestamp with time zone
            1266: 'time',       # time with time zone
            # JSON types
            114: 'text',        # json
            3802: 'text',       # jsonb
        }

    def _get_db_type_mapping_by_type(self, db_type):
        """
        Get database type mapping based on database type name.
        Supports PostgreSQL, MySQL, Oracle, SQL Server, etc.
        """
        if db_type in ('postgresql', 'postgres', 'pg'):
            return {
                # Numeric types
                16: 'boolean',      # bool
                20: 'integer',      # bigint
                21: 'integer',      # smallint
                23: 'integer',      # integer
                700: 'float',       # real
                701: 'float',       # double precision
                1700: 'float',      # numeric
                # String types
                25: 'text',         # text
                1043: 'char',       # character
                1042: 'char',       # character varying (varchar)
                # Date/Time types
                1082: 'date',       # date
                1083: 'time',       # time without time zone
                1114: 'datetime',   # timestamp without time zone
                1184: 'datetime',   # timestamp with time zone
                1266: 'time',       # time with time zone
                # JSON types
                114: 'text',        # json
                3802: 'text',       # jsonb
            }
        elif db_type in ('mysql',):
            return {
                1: 'char',          # TINYINT
                2: 'integer',       # SMALLINT
                3: 'integer',       # LONG
                4: 'float',         # FLOAT
                5: 'float',         # DOUBLE
                6: 'float',         # NULL
                7: 'datetime',      # TIMESTAMP
                8: 'integer',       # BIGINT
                9: 'integer',       # INT24
                10: 'date',         # DATE
                11: 'time',         # TIME
                12: 'datetime',     # DATETIME
                13: 'integer',      # YEAR
                15: 'text',         # VARCHAR
                16: 'text',         # BIT
                245: 'text',        # JSON
                246: 'float',       # DECIMAL
                247: 'text',        # ENUM
                248: 'text',        # SET
                249: 'text',        # TINY_BLOB
                250: 'text',        # MEDIUM_BLOB
                251: 'text',        # LONG_BLOB
                252: 'text',        # BLOB
            }
        elif db_type in ('oracle', 'ora'):
            return {
                2: 'integer',       # NUMBER
                3: 'float',         # FLOAT
                12: 'text',         # VARCHAR2
                91: 'date',         # DATE
                92: 'time',         # TIME
                93: 'datetime',     # DATETIME
                104: 'integer',     # INTEGER
            }
        elif db_type in ('mssql', 'sqlserver', 'tsql'):
            return {
                -6: 'integer',      # TINYINT
                -5: 'integer',      # BIGINT
                1: 'char',          # CHAR
                2: 'integer',       # NUMERIC
                3: 'float',         # DECIMAL
                4: 'integer',       # INTEGER
                5: 'float',         # SMALLINT
                6: 'float',         # FLOAT
                7: 'float',         # REAL
                12: 'text',         # VARCHAR
                91: 'date',         # DATE
                92: 'time',         # TIME
                93: 'datetime',     # DATETIME
            }
        else:
            return {}

    def _build_field_infos(self, datas, type_mapping):
        """
        Build field info list from query results.
        For external databases, infer field types from data.
        """
        if not datas:
            return []
        
        field_infos = []
        first_row = datas[0]
        
        for field_name, value in first_row.items():
            # Infer field type from value type
            if value is None:
                field_type = 'other'
            elif isinstance(value, bool):
                field_type = 'boolean'
            elif isinstance(value, int):
                field_type = 'integer'
            elif isinstance(value, float):
                field_type = 'float'
            elif isinstance(value, str):
                # Check if it looks like a date
                if len(value) == 10 and value[4] == '-' and value[7] == '-':
                    field_type = 'date'
                # Check if it looks like a datetime
                elif len(value) >= 19 and value[4] == '-' and value[7] == '-' and value[10] == 'T':
                    field_type = 'datetime'
                else:
                    field_type = 'text'
            else:
                field_type = 'other'
            
            field_infos.append({
                'name': field_name,
                'field_name': field_name,
                'field': field_name,
                'title': field_name,
                'field_type': field_type,
            })
        
        return field_infos

    def get_data_source_info(self):
        """
        get data source info
        """
        self.ensure_one()

        data_source_type_name = self.data_source_type_name
        data_source_info = {
            'id': self.id,
            'data_source_type_name': data_source_type_name,
            'result_type': self.result_type_name,
            'is_valid': False,
            'fields_as_category': self.fields_as_category,
            'fetch_previous_data': self.fetch_previous_data,
            'data_source_field_ids': self.data_source_field_ids.read()
        }

        if data_source_type_name == 'model':
            data_source_info.update({
                'model_id': self.model_id.id,
                'model_name': self.model_id.model,
                'model': self.model_id.model,
                'domain': self.domain,
                'context': self.context,
                'model_field_ids': self.model_field_ids.read(),
                'group_by_info_ids': self.group_by_info_ids.read(),
                'order_by_info_ids': self.order_by_info_ids.read(),
                'limit': self.limit
            })

            if self.model_id:
                data_source_info['is_valid'] = True

        elif data_source_type_name == 'method':
            data_source_info.update({
                'method': self.method,
            })
            if self.model_id and self.method:
                data_source_info['is_valid'] = True
        elif data_source_type_name == 'sql':
            data_source_info.update({
                'sql': self.sql,
            })
            if self.sql:
                data_source_info['is_valid'] = True
        elif data_source_type_name == 'record':
            data_source_info.update({
                'res_id': self.res_id,
                'res_model': self.res_model,
            })
            if self.res_id and self.res_model:
                data_source_info['is_valid'] = True
        elif data_source_type_name == 'json':
            data_source_info.update({
                'json_data': self.json_data,
                'json_data_format': self.json_data_format,
            })
            if self.json_data:
                data_source_info['is_valid'] = True
        elif data_source_type_name == 'code':
            data_source_info.update({
                'code': self.code,
            })
            if self.code:
                data_source_info['is_valid'] = True
        elif data_source_type_name == 'none':
            data_source_info['is_valid'] = True

        # deal with the raw fields
        for raw_field in data_source_info.get('data_source_field_ids', []):
            if raw_field['series_type_id']:
                raw_field['series_type'] = raw_field['series_type_id'][1]

        return data_source_info
    
    def is_all_fields_aggregates(self):
        """
        check if all fields are aggregates
        """
        self.ensure_one()
        return all([field.column_arggregation for field in self.data_source_field_ids])

    @api.model
    def get_data_from_model(self, options, get_field_infos=True):
        """
        use the internal search_read method or the read_group method to get data
        """
        model_id = options.get('model_id')
        model = self.env['ir.model'].sudo().browse(model_id)
        
        # check domain type
        context = options.get('context')
        if context and isinstance(context, str):
            context = safe_eval(context)
        else:
            context = {}

        eval_context = self._get_eval_context(options)
        eval_context.update(context)

        domain = options.get('domain') 
        if options.get('direct_search', False):
            domain = str(domain)
            domain = safe_eval(domain, eval_context)

        # get extra domain form context
        extra_domain = self.env.context.get('extra_domain', [])
        if isinstance(extra_domain, str):
            extra_domain = safe_eval(extra_domain, eval_context)
        domain = expression.AND([domain, extra_domain])

        limit = options.get('limit', None)
        offset = options.get('offset', None)
        
        model_field_ids = options.get('model_field_ids', [])
        group_by_info_ids = options.get('group_by_info_ids', [])
        order_by_info_ids = options.get('order_by_info_ids', [])

        # get field infos
        field_infos = []
        name_cache = {} 
        
        # group by infos
        for group_by_info in group_by_info_ids:
            title = group_by_info['field_description'] or group_by_info[
                'field_name'] or group_by_info['full_name']
            name = group_by_info['full_name']
            if name_cache.get(name):
                continue
            field_infos.append({
                'field': name,
                'field_name': name,
                'field_type': group_by_info['field_type'],
                'string': title,
                'title': title,
            })
            name_cache[group_by_info['full_name']] = True
            # split by ':'
            if ':' in name:
                name = name.split(':')[0]
                name_cache[name] = True

        if get_field_infos:
            for model_field in model_field_ids:
                title = model_field['field_description'] \
                    or model_field['field_name'] \
                        or model_field['full_name']
                name = model_field['field_name']
                if name_cache.get(name):
                    continue

                # check if it is in group by infos
                field_infos.append({
                    'field': name,
                    'field_name': name,
                    'field_type': model_field['field_type'],
                    'string': title,
                    'title': title,
                })
                name_cache[model_field['full_name']] = True

            # order by infos
            for order_by_info in order_by_info_ids:
                title = order_by_info.get('field_description') \
                    or order_by_info.get('field_name') \
                        or order_by_info.get('full_name')
                name = order_by_info.get('field_name') or order_by_info.get('name')
                if name_cache.get(name):
                    continue
                field_infos.append({
                    'field': name,
                    'field_name': name,
                    'field_type': order_by_info.get('field_type'),
                    'string': title,
                    'title': title,
                })

        # get field names
        extra_field_ids = [
            group_by_info['field_id'] for group_by_info in group_by_info_ids if group_by_info['field_id']]
        extra_fields = self.env['ir.model.fields'].sudo().browse(extra_field_ids)

        extra_fields_names = extra_fields.mapped('name')
        for order_by_info in order_by_info_ids:
            if order_by_info.get('name'):
                extra_fields_names.append(order_by_info['name'])
            elif order_by_info.get('field_name'):
                extra_fields_names.append(order_by_info['field_name'])
        extra_fields_names = list(set(extra_fields_names))

        if group_by_info_ids:
            field_names = [model_field['full_name'] for model_field in model_field_ids if model_field['full_name']]
        else:
            field_names = [model_field['field_name'] for model_field in model_field_ids if model_field['full_name'] and model_field['field_name'] not in extra_fields_names]

        field_names = field_names + extra_fields_names
        field_names = list(set(field_names))
        
        if not model_id:
            return {
                'field_infos': field_infos,
                'datas': [],
            }

        group_by_names = [
            group_by_info['full_name'] for group_by_info in group_by_info_ids if group_by_info['full_name']]
        group_by_names = list(set(group_by_names))
        order_by_names = [
            order_by_info['full_name'] for order_by_info in order_by_info_ids if order_by_info['full_name']]

        # check if all the fields has column aggregate
        if len(group_by_info_ids) > 0:
            if not get_field_infos and self.is_all_fields_aggregates():
                for field in self.data_source_field_ids:
                    if field.column_arggregation:
                        group_by_names.append(field.full_name)

        orderBy = False
        order_by_names = list(set(order_by_names))
        if not orderBy:
            orderBy = ', '.join(order_by_names) if order_by_names else None

        if len(group_by_info_ids) > 0:
            datas = self.env[model.model].sudo().with_context(context or {}).read_group(
                domain=domain,
                fields=field_names,
                groupby=group_by_names,
                orderby= orderBy,
                limit=limit,
                offset=offset or 0,
                lazy=False)
        else:
            if len(field_names) == 0:
                field_names = ['id']
                field_infos.append({
                    'field': 'id',
                    'field_name': 'id',
                    'field_type': 'integer',
                    'string': 'id',
                    'title': 'id',
                })

            # use search to get data
            datas = self.env[model.model].sudo().with_context(context).search_read(
                domain=domain,
                fields=field_names,
                limit=limit,
                offset=offset or 0,
                order=orderBy,
            )
        
        if len(group_by_info_ids) > 1:
            for record in datas:
                group_by_names = []
                for group_by_info in group_by_info_ids:
                    # check if is tuple or list
                    val = record[group_by_info['full_name']]
                    if isinstance(val, (tuple, list)):
                        val = f'{val[0]},{val[1]}'
                    group_by_names.append(str(val))
                record['__group_by_name'] = ' / '.join(group_by_names[1:])

        # get all the field infos
        if len(datas) > 0 and get_field_infos:
            first_record = datas[0]
            keys = list(first_record.keys())
            for key in keys:
                if key not in field_names:
                    field_type = 'char'
                    if isinstance(first_record[key], (int)):
                        field_type = 'integer'
                    elif isinstance(first_record[key], (float)):
                        field_type = 'float'
                    else:
                        field_type = 'char'

                    field_infos.append({
                        'field': key,
                        'field_name': key,
                        'field_type': field_type,
                        'string': key,
                        'title': key,
                    })

        # get all the slection field selection infos
        selection_names = []
        for field_info in field_infos:
            if field_info['field_type'] == 'selection':  
                selection_names.append(field_info['field_name'])

        selections = {}
        if selection_names:
            selection_names = list(set(selection_names))
            for selection_field_info in selection_names:
                selections[selection_field_info] = self.env[
                    model.model]._fields[selection_field_info]._description_selection(self.env)

        # remove id:count
        field_infos = [
            field_info for field_info in field_infos if field_info['field'] and field_info['field'] != 'id:count']

        # unique field infos
        field_infos = list({v['field']: v for v in field_infos}.values())

        # update selection in data
        for data in datas:
            for name in selection_names:
                if name in data:
                    data[name] = dict(selections[name]).get(data[name], '')

        return {
            'field_infos': field_infos,
            'selections': selections,
            'datas': datas,
        }

    @api.model
    def get_data_from_model_method(
        self, model_id, method, extra_context, get_field_infos=True):
        """
        get data from model method
        """
        if not model_id or not method:
            return {
                'field_infos': [],
                'datas': [],
            }
        
        if 'params' not in extra_context:
            extra_context['params'] = Box(extra_context.get('params', {}))

        model = self.env['ir.model'].sudo().browse(model_id)
        datas = getattr(self.env[model.model], method)(extra_context)

        return {
            'field_infos': self._get_field_infos(datas, extra_context) if get_field_infos else [],
            'datas': datas,
        }
    
    @api.model
    def get_data_from_json(self, json_data, extra_context, get_field_infos=True):
        """
        get data from json
        """
        json_data_format = extra_context.get('json_data_format')
        if not json_data or not json_data_format:
            return {
                'field_infos': [],
                'datas': [],
            }

        datas = json5.loads(json_data or '[]')
        if json_data_format == 'dimensions_datas' and len(datas) > 0:
            names = datas[0]
            datas = datas[1:]
            datas = [dict(zip(names, data)) for data in datas]

        return {
            'field_infos': self._get_field_infos(datas, extra_context) if get_field_infos else [],
            'datas': datas,
        }
    
    @tools.ormcache()
    def get_custom_result_type(self):
        """
        get custom result type
        """
        return self.env.ref('ylhc_dashboard_base.result_type_custom')
    
    def import_lib(self, module, eval_context={}):
        """
        import module
        """
        if module not in eval_context:
            tmp = __import__(module)
            names = dir(tmp)
            atrributes = {}
            for name in names:
                atrributes[name] = getattr(tmp, name)
                target = getattr(tmp, name)
                if inspect.ismodule(target):
                    atrributes[name] = getattr(target, '__all__', [])
                else:
                    atrributes[name] = name
            eval_context[module] = wrap_module(tmp, atrributes)

    def import_lib_from(self, module, atrributes, eval_context={}):
        """
        import module from names
        """
        tmp = __import__(module)
        for name in atrributes:
            atrributes[name] = getattr(tmp, name)
            target = getattr(tmp, name)
            if inspect.ismodule(target):
                atrributes[name] = getattr(target, '__all__', [])
            else:
                atrributes[name] = name
        eval_context[module] = wrap_module(module, atrributes)

    @api.model
    def get_data_from_code(self, code, extra_context={}, get_field_infos=True):
        """
        get data from python code
        """
        if not code:
            return {
                'datas': [],
                'field_infos': [],
            }

        eval_context = self._get_eval_context()
        eval_context.update(extra_context)
        if 'params' not in eval_context:
            eval_context['params'] = Box(eval_context.get('params', {}))
        eval_context['import_lib'] = self.import_lib
        eval_context['import_lib_from'] = self.import_lib_from
        eval_context['result'] = None

        # get all the import xxx
        import_modules = re.findall(r'import\s+([\w\.]+)', code)
        for module in import_modules:
            self.import_lib(module, eval_context)
        # replace import xxxx with ''
        code = re.sub(r'import\s+([\w\.]+)', '', code)

        # get all the from xxx import yyy
        import_from_modules = re.findall(r'from\s+([\w\.]+)\s+import\s+([\w\.]+)', code)
        for module, names in import_from_modules:
            self.import_lib_from(module, names, eval_context)
        # replace from xxxx import yyy with ''
        code = re.sub(r'from\s+([\w\.]+)\s+import\s+([\w\.]+)', '', code)

        safe_eval(code, eval_context, mode="exec", nocopy=True) 
        result = eval_context.get('result')

        # covert style
        if self.result_type_id != self.get_custom_result_type():
            if len(result) > 0:
                first_record = result[0]
                if isinstance(first_record, (list, tuple)):
                    names = result[0]
                    datas = result[1:]
                    result = [dict(zip(names, data)) for data in datas]

        return {
            'datas': result,
            'field_infos': self._get_field_infos(result, extra_context) if get_field_infos else [],
        }
    
    def _get_field_infos(self, results, extra_context, result_type=None):
        """
        get field infos
        """
        field_infos = []
        # do not get result type for custom format data
        custom_result_type = self.get_custom_result_type()
        if not result_type:
            if self.result_type_id == custom_result_type:
                return field_infos
        else:
            if result_type == custom_result_type:
                return field_infos
        
        # check type
        if not isinstance(results, (list)):
            return field_infos
        
        if len(results) > 0:
            first_record = results[0]
            # check the type
            if isinstance(first_record, (dict)):
                keys = list(first_record.keys())
                for key in keys:
                    field_type = 'char'
                    if isinstance(first_record[key], (int)):
                        field_type = 'integer'
                    elif isinstance(first_record[key], (float)):
                        field_type = 'float'
                    else:
                        field_type = 'char'

                    field_infos.append({
                        'field': key,
                        'field_name': key,
                        'field_type': field_type,
                        'string': key,
                        'title': key,
                    })
            elif isinstance(first_record, (list)):
                for index, value in enumerate(first_record):
                    field_infos.append({
                        'field': value,
                        'field_name': value,
                        'field_type': 'char',
                        'string': value,
                        'title': value,
                    })

        return field_infos
    
    def get_extra_context(self, options={}):
        """
        get extra context
        """
        search_infos = options.get('search_infos', [])
        context = {
            'search_infos': search_infos,
            'offset': options.get('offset', None),
            'limit': options.get('limit', None),
        }

        # mearge params value
        params_dict = {}
        if options.get('params', None) != None:
            params_dict = options.get('params')
        else:
            params_dict = self.parameter_ids.get_parameters()

        for search_info in search_infos:

            key = search_info.get('key')
            if not key:
                continue

            apply_to_param = search_info.get('apply_to_params')
            if not apply_to_param:
                continue

            type = search_info.get('type')
            if type == 'datetime_range':
                params_dict[key] = {
                    'start': search_info.get('start'),
                    'end': search_info.get('end')
                }
            else:
                value = search_info.get('value')
                if key in params_dict:
                    params_dict[key]['value'] = value
                else:
                    params_dict[key] = {
                        'value': value,
                        'type': type,
                    }

        # box to use the dot notation
        context['params'] = Box(params_dict)
        context['search_infos'] = search_infos
        return context

    def get_datas(self, options={}):
        """
        internal get data
        """
        data_source_type_id = self.data_source_type_id
        if self.fetch_previous_data:
            options['fetch_previous_data'] = True

        result = {
            'datas': [],
            'field_infos': [],
        }

        limit = options.get('limit', None)
        offset = options.get('offset', None)
        orderBy = options.get('order_by', [])
        
        # get data from data source type
        type_code = data_source_type_id.code
        if type_code == 'model':

            if not options.get('fetch_model_data'):
                return result
            
            # Prepare base data
            field_names, model_field_cache, data_source_search_key_cache = self._prepare_field_caches()
            model_id = self.model_id.id
            model_field_ids = self.model_field_ids.read()
            group_by_info_ids = self._prepare_group_by_infos()
            order_by_info_ids = self._prepare_order_by_infos(orderBy)
            
            # Prepare execution context
            eval_context = self._get_full_context(options)
            
            # Build query domain
            domain = self._build_base_domain(eval_context)
            domain = self._apply_search_filters(domain, options, model_field_cache, data_source_search_key_cache)
            domain = self._apply_drill_up_domain(domain)
            domain = self._apply_linked_action_domain(domain)
            
            # Apply datetime ranges and get data
            domain = self._apply_datetime_ranges(domain, eval_context, options)
            
            # Calculate limit
            limit = self._calculate_limit(limit)
            
            # Fetch data
            result = self._fetch_model_data(
                model_id, 
                domain, 
                eval_context, 
                model_field_ids, 
                limit, 
                offset, 
                group_by_info_ids, 
                order_by_info_ids
            )
            
            # Fetch previous data if needed
            if options.get('fetch_previous_data', False):
                # Get previous domain from current domain with range info
                previous_domain, range_info = self._get_previous_period_domain(domain, options, eval_context)
                previous_result = self._fetch_model_data(
                    model_id, 
                    previous_domain, 
                    eval_context, 
                    model_field_ids, 
                    limit, 
                    offset, 
                    group_by_info_ids, 
                    order_by_info_ids
                )
                result['previous_datas'] = previous_result
                result['range_info'] = range_info
                
            return result
        elif type_code == 'sql':
            if not options.get('fetch_sql_data', True):
                return result
            extra_context = self.get_extra_context(options)
            return self.get_data_from_sql(self.sql, extra_context)
        elif type_code == 'method':
            if not options.get('fetch_model_method_data', True):
                return result
            model_id = self.model.id
            extra_context = self.get_extra_context(options)
            return self.get_data_from_model_method(model_id, self.method, extra_context)
        elif type_code == 'json':
            if not options.get('fetch_json_data', True):
                return result
            extra_context = self.get_extra_context(options)
            extra_context['json_data_format'] = self.json_data_format
            return self.get_data_from_json(self.json_data, extra_context)
        elif type_code == 'code':
            if not options.get('fetch_code_data', True):
                return result
            extra_context = self.get_extra_context(options)
            return self.get_data_from_code(self.code, extra_context)
    
    def get_talbe_datas(self, options={}):
        """
        get table data
        """
        result = self.get_datas(options)
        return result.get('datas', [])
    
    def get_data_source(self, options={}):
        """
        get data from data source, as we need to preview, so we can not get data from self
        """
        result = self.get_datas(options)

        data_source_info = self.get_data_source_info()

        # compute __group_by_name as model has computed
        if self.multi_group_by and self.data_source_type_name != 'model':
            group_by_names = []
            data_source_field_ids = data_source_info.get('data_source_field_ids')
            
            # get from raw fields
            for raw_field in data_source_field_ids:
                if raw_field.get('group_by') and not raw_field.get('category'):
                    group_by_names.append(raw_field.get('field_name'))

            # compute __group_by_name
            datas = result.get('datas', [])
            for data in datas:
                group_by_name = ''
                for group_by_name in group_by_names:
                    group_by_name += str(data.get(group_by_name, '')) + '/'
                group_by_name = group_by_name[:-1]
                data['__group_by_name'] = group_by_name

        return {
            'id': self.id,
            'is_ref': False,
            'data_source_info': data_source_info,
            'datas': result.get('datas', []) if result else [],
            'get_previous': data_source_info.get('get_previous', False) if result else False,
            'previous_datas': result.get('previous_datas', []) if result else [],
            'selections': result.get('selections', {}) if result else {},
        }

    @api.model
    def get_test_data(self, extra_context):
        """
        get test data from data source
        """
        data = [
            { 'product': 'Matcha Latte', '2015': 43.3, '2016': 85.8, '2017': 93.7 },
            { 'product': 'Milk Tea', '2015': 83.1, '2016': 73.4, '2017': 55.1 },
            { 'product': 'Cheese Cocoa', '2015': 86.4, '2016': 65.2, '2017': 82.5 },
            { 'product': 'Walnut Brownie', '2015': 72.4, '2016': 53.9, '2017': 39.1 }]
        
        return data
    
    def _get_eval_context(self, options={}):
        """
        Get the context used when evaluating python code
        """
        import json5
        import pendulum

        context = {
            'context': self.env.context,
            'extra_context': self.get_extra_context(options),
            'env': self.env,
            'self': self,
            'datetime': datetime,
            'context_today': datetime.datetime.now,
            'user': self.env.user.with_context({}),
            'time': time,
            'res_company': self.env.company.sudo(),
            'json5': wrap_module(json5, getattr(json5, '__all__', [])),
            'pendulum': wrap_module(pendulum, getattr(pendulum, '__all__', [])),
        }
        return context

    def combine_raw_fields(self, data_source_field_ids):
        """
        combine raw fields
        """
        if not data_source_field_ids:
            return []
        
        # get old raw fields
        old_raw_fields = []
        for raw_field in self.data_source_field_ids:
            old_raw_fields.append({
                'name': raw_field.name,
                'alias': raw_field.alias,
                'measure': raw_field.measure,
                'category': raw_field.category,
                'column_arggregation': raw_field.column_arggregation,
                'group_by': raw_field.group_by,
            })
        old_cache = {old_raw_field['name']: old_raw_field for old_raw_field in old_raw_fields}

        # update fields info
        for raw_field in data_source_field_ids:
            if raw_field['field_name'] in old_cache:
                old_raw_field = old_cache[raw_field['field_name']]
                if old_raw_field['column_arggregation']:
                    raw_field['bottomCalc'] = old_raw_field['column_arggregation']
                else:
                    raw_field['bottomCalc'] = False

        return data_source_field_ids
    
    def normalize_field_type(self, field_type):
        """
        normalize field type
        """
        if not field_type:
            return 'other'
        
        field_type = field_type.lower()
        if field_type == 'many2one':
            return 'integer'
        elif field_type == 'one2many':
            return 'array'
        elif field_type == 'many2many':
            return 'array'
        elif field_type == 'reference':
            return 'char'
        elif field_type == 'varchar':
            return 'char'
        elif field_type == 'text':
            return 'char'
        elif field_type not in ['char', 'integer', 'float', 'boolean', 'date', 'datetime', 'array']:
            return 'other'
        else:
            return field_type

    @api.onchange('fake_field')
    def onchange_fake_field(self):
        """
        when fake field changed, update fields
        """
        datas = self.fake_field
        if datas:
            columns = json.loads(datas)

            measure_fields = []
            if self.data_source_type_id.name == 'model':
                for model_field in self.model_field_ids:
                    if model_field.measure:
                        measure_fields.append(model_field.field_name)

            # as the data is in memory, so we can not get data by read
            old_raw_fields = []
            for raw_field in self.data_source_field_ids:
                old_raw_fields.append({
                    'id': raw_field.id,
                    'field_name': raw_field.field_name, 
                    'field_type': raw_field.field_type,
                    'alias': raw_field.alias,
                    'measure': raw_field.measure,
                    'category': raw_field.category,
                    'column_arggregation': raw_field.column_arggregation,
                    'group_by': raw_field.group_by,
                    'supported_series_type_ids': raw_field.supported_series_type_ids,
                    'series_type_id': raw_field.series_type_id.id,
                    'hidden': raw_field.hidden,
                })
            old_cache = {old_raw_field['field_name']: old_raw_field for old_raw_field in old_raw_fields}

            data_source_field_ids = [(5, 0, 0)]
            for column in columns:
                vals = {}
                column_name = column.get('field_name')
                if column_name in old_cache:
                    vals = old_cache[column_name]
                else:
                    vals = {
                        'field_name': column_name,
                        'measure': False,
                        'category': False,
                        'field_type': self.normalize_field_type(column.get('field_type')),
                        'hidden': True if column_name == 'id' else False,
                    }

                if column_name in measure_fields:
                    vals['measure'] = True

                if self.group_by_info_ids:
                    if column.get('field_name') == self.group_by_info_ids[0].field_id.name:
                        vals['category'] = True
                        vals['measure'] = False
                        vals['group_by'] = True

                data_source_field_ids.append((0, 0, vals))

            self.data_source_field_ids = data_source_field_ids

    @api.onchange('model')
    def onchange_model(self):
        """
        when model changed, update fields
        """
        self.group_by_info_ids = False
        self.order_by_info_ids = False
        self.model_field_ids = False
        self.data_source_field_ids = False

    def do_query(self):
        """
        do query
        """
        if self.data_source_type_id.name == 'model':
            if not self.model:
                return []
            
            # avoid to get too many data
            if not self.model_field_ids \
                and not self.group_by_info_ids \
                    and not self.order_by_info_ids \
                        and not self.limit:
                raise exceptions.UserError(_('Please set model fields, group by, order by or limit!'))
            
        data_source = self.get_data_source()
        return data_source

    @api.onchange('drill_field_id', 'drill_operator')
    def onchange_drill_info(self):
        """
        calc the drill down domain
        """
        self.ensure_one()
        if self.drill_field_id and self.drill_operator:
            self.drill_domain = f"[('{self.drill_field_id.name}', '{self.drill_operator}', context.get('$drill_field'))]"
        else:
            self.drill_domain = False

    @api.onchange('link_action_field_id', 'link_action_operator')
    def onchange_linked_info(self):
        """
        calc the link action domain linked_value
        """
        self.ensure_one()
        if self.link_action_field_id and self.link_action_operator:
            self.link_action_domain = \
                f"[('{self.link_action_field_id.name}', '{self.link_action_operator}', context.get('$linked_field'))]"
        else:
            self.link_action_domain = False

    @api.onchange('group_by_info_ids')
    def onchange_group_by_infos(self):
        """
        when group by infos changed, update fields
        """
        self.ensure_one()
        if self.group_by_info_ids:
            self.has_group_by = True
        else:
            self.has_group_by = False

    @api.onchange('model_field_ids')
    def onchange_model_fields(self):
        """
        when model fields changed, update fields
        """
        # has_time_field
        self.has_time_field = bool(self.model_field_ids.filtered(lambda x: x.show_time))

    @tools.ormcache()
    def _get_data_source_types(self):
        """
        get data source type
        """
        return self.env['ylhc_dashboard.data_source_type'].search([]).ids

    @tools.ormcache()
    def _get_result_types(self):
        return self.env['ylhc_dashboard.result_type'].search([]).ids

    @api.onchange('json_data_format')
    def onchange_json_data_format(self):
        """
        when json data format changed, update json data
        """
        if not self.json_data or self.json_data.strip() == '':
            if self.json_data_format == 'key_val':
                self.json_data = default_json_data_key_val
            else:
                self.json_data = default_json_data_dimensions_datas
        else:
            if self.json_data_format == 'key_val':
                json_data = json5.loads(self.json_data)
                if len(json_data) == 0:
                    return
                keys = json_data[0]
                for i in range(1, len(json_data)):
                    json_data[i] = dict(zip(keys, json_data[i]))
                # remove first line
                json_data = json_data[1:]
                self.json_data = json5.dumps(json_data, indent=4)
            else:
                # convert to dimensions_datas
                json_data = json5.loads(self.json_data)
                if len(json_data) == 0:
                    return
                keys = list(json_data[0].keys())
                json_data = [keys] + [[item[key] for key in keys] for item in json_data]
                self.json_data = json5.dumps(json_data, indent=4)

    def _prepare_field_caches(self):
        """
        prepare field caches
        """
        field_names = {}
    def _prepare_field_caches(self):
        """
        prepare field caches
        """
        field_names = {}
        model_field_cache = {}
        data_source_search_key_cache = {}
        
        for model_field in self.model_field_ids:
            field_names[model_field.field_name] = True
            model_field_cache[model_field.field_name] = model_field
        
        for data_source_field in self.data_source_field_ids:
            field_names[data_source_field.field_name] = True
            if data_source_field.search_key:
                data_source_search_key_cache[data_source_field.search_key] = data_source_field
                
        for group_by_info in self.group_by_info_ids:
            if group_by_info.field_id:
                field_names[group_by_info.field_id.name] = True

        for order_by_info in self.order_by_info_ids:
            if order_by_info.field_id:
                field_names[order_by_info.field_id.name] = True
                
        return field_names, model_field_cache, data_source_search_key_cache

    def _prepare_group_by_infos(self):
        """
        prepare group by infos
        """
        group_by_info_ids = self.group_by_info_ids.read()
        for group_by_info in group_by_info_ids:
            if group_by_info['field_id']:
                group_by_info['field_id'] = group_by_info['field_id'][0]
        return group_by_info_ids

    def _prepare_order_by_infos(self, orderBy):
        """
        prepare order by infos
        """
        if orderBy:   
            order_by_info_ids = []
            for order_by_info in orderBy:
                order_by_info_ids.append({
                    'name': order_by_info['name'],
                    'field': order_by_info['name'],
                    'full_name': order_by_info['name'] + ' ' + ('asc' if order_by_info['asc'] else 'desc')
                })
        else:
            order_by_info_ids = self.order_by_info_ids.read()
            for order_by_info in order_by_info_ids:
                if order_by_info['field_id']:
                    order_by_info['field_id'] = order_by_info['field_id'][0]
        return order_by_info_ids

    def _get_full_context(self, options):
        """
        prepare eval context
        """
        if hasattr(self, 'dashboard_id'):
            dashboard = self.dashboard_id
        elif self.env.context.get('dashboard_id'):
            dashboard = self.env.context.get('dashboard_id')
        else:
            dashboard = self.config_id.dashboard_id

        variables = dashboard.get_system_variables()
        
        eval_context = self._get_eval_context(options)
        eval_context.update(variables)

        # Add extra context
        extra_context = self.get_extra_context(options)
        if extra_context:
            eval_context.update(extra_context)

        # Handle custom context
        context = self.context
        if context and context.strip() != '':
            context = safe_eval(context, eval_context, mode="eval", nocopy=True)
            eval_context.update(context)
            
        return eval_context

    def _build_base_domain(self, eval_context, options=None):
        """
        Build base query domain
        """
        domain = self.domain or '[]'
        domain = domain.format(**eval_context)
        domain = safe_eval(domain, eval_context)

        # if not have datetime filter and not search info date or range filter add the dashboard range filter
        if options is None:
            options = {}
        if not self._has_datetime_filter() \
            and not self._has_search_info_date_or_range_filter(options) \
            and self._has_datetime_field():
            domain = self._add_dashboard_range_filter(domain)
        
        return domain

    def _has_datetime_field(self):
        """
        Check if model has any datetime field
        """
        for model_field in self.model_field_ids:
            if model_field.field_type in ['date', 'datetime']:
                return True
        return False

    def _has_datetime_filter(self):
        """
        Check if model has any datetime filter
        """
        for model_field in self.model_field_ids:
            if model_field.datetime_range:
                return True
        return False

    def _has_search_info_date_or_range_filter(self, options):
        """
        Check if search info contains date or range type filter
        """
        search_infos = options.get('search_infos', {})
        if not search_infos:
            return False
        
        for search_info in search_infos:
            search_type = search_info.get('type', 'char')
            # Check if search info contains date, datetime, or range type
            if search_type in ['date', 'datetime', 'datetime_range', 'date_range']:
                return True
        
        return False

    def _find_datetime_field_name(self):
        """
        Find datetime field name for range filtering.
        Priority: date/datetime field in model_field_ids > create_date
        """
        for model_field in self.model_field_ids:
            if model_field.field_type in ['date', 'datetime']:
                return model_field.field_name
        
        # Default to create_date if no date/datetime field found
        return 'create_date'

    def _add_dashboard_range_filter(self, domain):
        """
        Add dashboard default range filter when no datetime filter exists
        """
        # Get dashboard and its default range config
        if hasattr(self, 'dashboard_id'):
            dashboard = self.dashboard_id
        else:
            dashboard = self.config_id.dashboard_id

        if not dashboard or not dashboard.default_range:
            return domain
        
        default_range = dashboard.default_range
        date_field_name = self._find_datetime_field_name()
        
        # Calculate start and end dates based on default_range type
        start_date, end_date = self._get_range_dates(default_range)
        
        if start_date and end_date:
            domain = expression.AND([domain, [
                (date_field_name, '>=', start_date),
                (date_field_name, '<=', end_date)
            ]])
        
        return domain
    
    def _get_range_dates(self, datetime_range):
        """
        Get start and end dates from datetime_range configuration
        """
        if not datetime_range:
            return None, None
        
        # Get relative dates based on datetime_range settings
        try:
            start_date = datetime_range.start_time if hasattr(datetime_range, 'start_time') else None
            end_date = datetime_range.end_time if hasattr(datetime_range, 'end_time') else None
            return str(start_date), str(end_date)
        except Exception:
            return None, None

    def _apply_search_filters(self, domain, options, model_field_cache, data_source_search_key_cache):
        """Apply search filters"""
        search_infos = options.get('search_infos', {})
        if not search_infos:
            return domain

        for search_info in search_infos:
            domain = self._process_single_search_filter(
                domain, search_info, model_field_cache, data_source_search_key_cache)
        
        return domain

    def _process_single_search_filter(self, domain, search_info, model_field_cache, data_source_search_key_cache):
        """Process single search filter"""
        key = search_info.get('key')
        
        if not key:
            return domain

        # Handle known field search (check data_source_field first, then direct field name)
        if key in data_source_search_key_cache or key in model_field_cache:
            return self._apply_known_field_filter(domain, search_info, key, model_field_cache, data_source_search_key_cache)
        
        # Handle global field search
        return self._apply_global_field_filter(domain, search_info)

    def _apply_known_field_filter(self, domain, search_info, key, model_field_cache, data_source_search_key_cache):
        """
        Apply known field filter
        """
        value = search_info.get('value')
        operator = search_info.get('operator', '=')
        logic_and = search_info.get('logic_type', 'and') == 'and'
        type = search_info.get('type', 'char')

        # Try to find in data_source_search_key_cache first
        if key in data_source_search_key_cache:
            data_source_field = data_source_search_key_cache[key]
            key = data_source_field.field_name
        # Otherwise key is already the field name

        if type == 'datetime_range':
            start = search_info.get('start')
            end = search_info.get('end')
            domain = expression.AND([domain, [(key, '>=', start), (key, '<=', end)]])
        else:
            if logic_and:
                domain = expression.AND([domain, [(key, operator, value)]])
            else:
                domain = expression.OR([domain, [(key, operator, value)]])
                
        return domain

    def _apply_global_field_filter(self, domain, search_info):
        """
        Apply global field filter for data_source_field with affect_by_global=True
        """
        value = search_info.get('value')
        operator = search_info.get('operator', '=')
        logic_and = search_info.get('logic_type', 'and') == 'and'
        type = search_info.get('type', 'char')
        key = search_info.get('key')

        for data_source_field in self.data_source_field_ids:
            if data_source_field.affect_by_global \
                and data_source_field.field_type in ['datetime', 'date'] \
                    and type in ['datetime_range', 'date_range', 'date']:
                domain = self._apply_datasource_datetime_filter(domain, data_source_field, search_info, logic_and)
                
        return domain

    def _apply_datasource_datetime_filter(self, domain, data_source_field, search_info, logic_and):
        """
        Apply datetime filter for data_source_field
        """
        value = search_info.get('value')
        operator = search_info.get('operator', '=')
        type = search_info.get('type', 'char')
        field_name = data_source_field.field_name

        if type == 'datetime_range':
            start = search_info.get('start')
            end = search_info.get('end')
            domain = expression.AND([domain, [(field_name, '>=', start), (field_name, '<=', end)]])
        else:
            if logic_and:
                if data_source_field.field_type == 'datetime' and operator == '=':
                    start_time = pendulum.parse(value).start_of('day').to_datetime_string()
                    end_time = pendulum.parse(value).end_of('day').to_datetime_string()
                    domain = expression.AND([domain, [(field_name, '>=', start_time), (field_name, '<=', end_time)]])
                else:
                    domain = expression.AND([domain, [(field_name, operator, value)]])
            else:
                if data_source_field.field_type == 'datetime' and operator == '=':
                    start_time = pendulum.parse(value).start_of('day')
                    end_time = pendulum.parse(value).end_of('day')
                    domain = expression.OR([domain, [(field_name, '>=', start_time), (field_name, '<=', end_time)]])
                else:
                    domain = expression.OR([domain, [(field_name, operator, value)]])
                    
        return domain

    def _apply_drill_up_domain(self, domain):
        """
        Apply drill up domain
        """
        if hasattr(self, 'drill_up_config_id'):
            has_drill_up = self.drill_up_config_id != False
        else:
            has_drill_up = self.config_id.drill_up_config_id

        if has_drill_up and self.drill_domain:
            eval_ctx = dict(self.env.context)
            drill_domain = safe_eval(self.drill_domain, {'context': eval_ctx})
            domain = expression.AND([domain, drill_domain])
            
        return domain

    def _apply_linked_action_domain(self, domain):
        """
        Apply linked action domain
        """
        if (self.env.context.get('$linked_field') and 
            self.env.context.get('$linked_value') and 
            self.link_to_config_id and 
            self.link_action_domain):
            
            eval_ctx = dict(self.env.context)
            linked_action_domain = safe_eval(self.link_action_domain or '[]', {'context': eval_ctx})
            domain = expression.AND([domain, linked_action_domain])
            
        return domain

    def _apply_datetime_ranges(self, domain, eval_context, options):
        """
        Apply datetime ranges
        """
        for model_field in self.model_field_ids:
            if model_field.datetime_range:
                domain = self._apply_field_datetime_range(domain, model_field, eval_context)
            elif model_field.range_start_time and model_field.range_end_time:
                domain = expression.AND(
                    [domain, [
                        (model_field.field_name, '>=', model_field.range_start_time), 
                        (model_field.field_name, '<=', model_field.range_end_time)]
                    ])
        return domain

    def _apply_field_datetime_range(self, domain, model_field, eval_context):
        """
        Apply field datetime range
        """
        start, end = self._calculate_datetime_range(model_field, eval_context, is_previous=False)
        if start and end:
            domain = expression.AND([domain, [(model_field.field_name, '>=', start), (model_field.field_name, '<=', end)]])
        return domain

    def _apply_field_previous_datetime_range(self, domain, model_field, eval_context):
        """
        Apply field previous datetime range
        """
        start, end = self._calculate_datetime_range(model_field, eval_context, is_previous=True)
        if start and end:
            domain = expression.AND(
                [domain, [(model_field.field_name, '>=', start), (model_field.field_name, '<=', end)]])
        return domain

    def _calculate_datetime_range(self, model_field, eval_context, is_previous=False):
        """
        Calculate datetime range
        """
        return self._calculate_relative_datetime_range(model_field, eval_context, is_previous)

    def _calculate_relative_datetime_range(self, model_field, eval_context, is_previous):
        """
        Calculate relative datetime range
        """
        relative_to = eval_context.get('params', {}).get(model_field.relative_to)
        if relative_to:
            relative_to = pendulum.parse(relative_to)
            delta = pendulum.today().diff(relative_to)
            
            if is_previous:
                base_start = model_field.datetime_range.previous_start_time
                base_end = model_field.datetime_range.previous_end_time
            else:
                base_start = model_field.datetime_range.start_time
                base_end = model_field.datetime_range.end_time
                
            start = pendulum.instance(base_start).add(
                years=delta.years, months=delta.months, days=delta.days, 
                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
            ).to_datetime_string()
            
            end = pendulum.instance(base_end).add(
                years=delta.years, months=delta.months, days=delta.days, 
                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
            ).to_datetime_string()
        else:
            start = model_field.datetime_range.previous_start_time.strftime('%Y-%m-%d %H:%M:%S')
            end = model_field.datetime_range.previous_end_time.strftime('%Y-%m-%d %H:%M:%S')
            
        return start, end

    def _get_previous_period_domain(self, domain, options, eval_context):
        """
        Get domain for previous period data with range type info.
        Returns: (domain, range_info)
        Logic: 
        1. Check if search_infos contains datetime_range
        2. Check if model_field_ids has datetime_range field
        3. Check dashboard configuration
        4. If no datetime field, use create_date
        """
        if hasattr(self, 'dashboard_id'):
            dashboard = self.dashboard_id
        else:
            dashboard = self.config_id.dashboard_id

        # Step 1: Check search_infos for datetime_range
        search_infos = options.get('search_infos', [])
        date_field_name = None
        start_date = None
        end_date = None
        range_type = None
        range_code = None
        
        for search_info in search_infos:
            if search_info.get('type') in ['datetime_range', 'date_range']:
                search_key = search_info.get('key')
                matching_search_key_field = None
                
                # Step 1: Try to find field matching search_key from data_source_field_ids
                if search_key:
                    for data_source_field in self.data_source_field_ids:
                        if data_source_field.search_key == search_key and data_source_field.field_type in ['date', 'datetime']:
                            matching_search_key_field = data_source_field
                            break
                
                # Step 2: If no search_key match found, check affect_by_global (
                # only if search_key is empty/false)
                if not matching_search_key_field and not search_key:
                    has_affected_field = any(
                        data_source_field.affect_by_global and data_source_field.field_type in ['date', 'datetime']
                        for data_source_field in self.data_source_field_ids
                    )
                    if has_affected_field:
                        # Use the first affected field
                        for data_source_field in self.data_source_field_ids:
                            if data_source_field.affect_by_global and data_source_field.field_type in ['date', 'datetime']:
                                matching_search_key_field = data_source_field
                                break
                
                if matching_search_key_field:
                    date_field_name = matching_search_key_field.field_name
                    start_date = search_info.get('start')
                    end_date = search_info.get('end')
                    
                    # Check if search_info has relative_to and adjust dates accordingly
                    relative_to = search_info.get('relative_to')
                    if relative_to:
                        relative_to_value = eval_context.get('params', {}).get(relative_to)
                        if relative_to_value:
                            # Calculate adjusted dates based on relative_to
                            relative_to_date = pendulum.parse(relative_to_value)
                            delta = pendulum.today().diff(relative_to_date)
                            
                            start_date = pendulum.instance(pendulum.parse(start_date)).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                            
                            end_date = pendulum.instance(pendulum.parse(end_date)).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                    
                    range_type = 'search_info'
                    range_code = search_info.get('type')
                break
        
        # Step 2: Check model_field_ids for datetime_range field
        if not date_field_name:
            for model_field in self.model_field_ids:
                if model_field.datetime_range:
                    date_field_name = model_field.field_name
                    # Calculate previous period using the field's datetime_range
                    start_date, end_date = self._apply_field_previous_datetime_range(
                        [], model_field, eval_context)
                    if isinstance(start_date, list):
                        # _apply_field_previous_datetime_range returns a modified domain
                        # Extract dates from datetime_range directly
                        start_date = model_field.datetime_range.previous_start_time
                        end_date = model_field.datetime_range.previous_end_time
                    
                    # Check if model_field has relative_to and adjust dates accordingly
                    if hasattr(model_field, 'relative_to') and model_field.relative_to:
                        relative_to = eval_context.get('params', {}).get(model_field.relative_to)
                        if relative_to:
                            # Calculate adjusted dates based on relative_to
                            relative_to_date = pendulum.parse(relative_to)
                            delta = pendulum.today().diff(relative_to_date)
                            
                            start_date = pendulum.instance(start_date).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                            
                            end_date = pendulum.instance(end_date).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                    
                    range_type = 'model_field'
                    range_code = model_field.datetime_range.code if hasattr(model_field.datetime_range, 'code') else 'datetime_range'
                    break
        
        # Step 3: Check dashboard configuration
        if not date_field_name:
            if dashboard and dashboard.default_range:
                date_field_name = self._find_datetime_field_name()
                # Get previous range dates from dashboard
                try:
                    default_range = dashboard.default_range
                    start_date = default_range.previous_start_time if hasattr(default_range, 'previous_start_time') else None
                    end_date = default_range.previous_end_time if hasattr(default_range, 'previous_end_time') else None
                    
                    # Check if any search_info has relative_target and adjust dates accordingly
                    relative = None
                    for search_info in search_infos:
                        if search_info.get('relative_target'):
                            relative = search_info
                            break
                    
                    if relative:
                        relative_to_value = relative.value
                        if relative_to_value:
                            # Calculate adjusted dates based on relative_to
                            relative_to_date = pendulum.parse(relative_to_value)
                            delta = relative_to_date.diff(pendulum.today())
                            
                            start_date = pendulum.instance(start_date).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                            
                            end_date = pendulum.instance(end_date).add(
                                years=delta.years, months=delta.months, days=delta.days,
                                hours=delta.hours, minutes=delta.minutes, seconds=delta.seconds
                            ).to_datetime_string()
                    
                    range_type = 'dashboard'
                    range_code = default_range.code if hasattr(
                        default_range, 'code') else 'default_range'
                except Exception:
                    start_date = None
                    end_date = None
        
        # Step 4: If no datetime field found, use create_date
        if not date_field_name:
            date_field_name = 'create_date'
            range_type = 'default'
            range_code = 'create_date'
        
        # Build previous period domain
        previous_domain = domain
        if date_field_name and start_date and end_date:
            previous_domain = expression.AND([domain, [
                (date_field_name, '>=', start_date),
                (date_field_name, '<=', end_date)
            ]])
        
        # Build range info
        range_info = {
            'type': range_type,  # 'search_info', 'model_field', 'dashboard', 'default'
            'code': range_code,
            'field_name': date_field_name,
            'start_date': str(start_date) if start_date else None,
            'end_date': str(end_date) if end_date else None,
        }
        
        return previous_domain, range_info

    def _calculate_limit(self, limit):
        """
        Calculate query limit
        """
        if limit and self.limit:
            return min(self.limit, limit)
        elif self.limit:
            return self.limit
        return limit

    def _fetch_model_data(
        self, model_id, domain, eval_context, model_field_ids, limit, offset, group_by_info_ids, order_by_info_ids):
        """Fetch model data"""
        return self.get_data_from_model({
            'model_id': model_id,
            'domain': domain,
            'context': eval_context,
            'model_field_ids': model_field_ids,
            'limit': limit,
            'offset': offset,
            'group_by_info_ids': group_by_info_ids,
            'order_by_info_ids': order_by_info_ids,
        })

    def update_linked_config(self):
        """
        update linked config
        """
        for record in self:
            if record.link_to_config_id:
                config_id = record.link_to_config_id.id
                config = self.env['ylhc_dashboard.any_config'].browse(config_id)
                config.linked_config_ids = [(4, record.any_config_id.id)]

    def export_data_source(self):
        """
        export data source
        """
        self.ensure_one()
        return {
            'sequence': self.sequence,
            'data_source': self.data_source_id.export_data_source(),
        }

    def import_data_source(self, data_source):
        """
        import data source
        """
        # create data source mixin
        data_source = self.env['ylhc_dashboard.data_source'].import_data_source(
            data_source['data_source'])
        data_source = self.create({
            'sequence': data_source['sequence'],
            'data_source_id': data_source.id
        })
        return data_source
