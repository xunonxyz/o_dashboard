# -*- coding: utf-8 -*-
# from odoo import http


# class YlhcComponents(http.Controller):
#     @http.route('/ylhc_components/ylhc_components', auth='public')
#     def index(self, **kw):
#         return "Hello, world"

#     @http.route('/ylhc_components/ylhc_components/objects', auth='public')
#     def list(self, **kw):
#         return http.request.render('ylhc_components.listing', {
#             'root': '/ylhc_components/ylhc_components',
#             'objects': http.request.env['ylhc_components.ylhc_components'].search([]),
#         })

#     @http.route('/ylhc_components/ylhc_components/objects/<model("ylhc_components.ylhc_components"):obj>', auth='public')
#     def object(self, obj, **kw):
#         return http.request.render('ylhc_components.object', {
#             'object': obj
#         })

