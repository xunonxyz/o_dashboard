# YLHC JSON Editor

YLHC JSON Editor 是一个为 Odoo 18 设计的通用 JSON 编辑器组件，从 `json_editor_widget` 重构而来。

## 主要变更

### 模块名称
- **旧名称**: `json_editor_widget`
- **新名称**: `ylhc_json_editor`

### Widget 名称
- **旧名称**: `json_editor`
- **新名称**: `ylhc_json_editor`

### 类名变更
- **旧类名**: `JsonEditorWidget`
- **新类名**: `YlhcJsonEditorWidget`

### CSS 类名
- **旧类名**: `.o_field_json_editor_widget`
- **新类名**: `.o_field_ylhc_json_editor`

## 使用方法

在表单视图中使用 YLHC JSON Editor：

```xml
<field name="json_field" widget="ylhc_json_editor" options="{'schema': schema_dict}"/>
```

或者通过 schema_field 参数指定 schema 字段：

```xml
<field name="json_field" widget="ylhc_json_editor" options="{'schema_field': 'schema_field_name'}"/>
```

## 功能特性

- ✅ 基于 JSON Schema 的结构化编辑
- ✅ Bootstrap 4 主题集成
- ✅ 颜色选择器支持
- ✅ 可折叠区域
- ✅ 后端动态配置 Schema

## 技术要求

- Odoo 18.0+
- 依赖模块: base, web

## 安装

1. 将模块放置在 `addons_path` 目录下
2. 更新应用列表
3. 安装 YLHC JSON Editor 模块

## 迁移指南

如果您之前使用 `json_editor_widget`，需要进行以下更改：

1. 更新依赖关系：将 `json_editor_widget` 替换为 `ylhc_json_editor`
2. 更新视图中的 widget 名称：将 `widget="json_editor"` 替换为 `widget="ylhc_json_editor"`
3. 如果有自定义 CSS，更新类名：将 `.o_field_json_editor_widget` 替换为 `.o_field_ylhc_json_editor`

## 许可证

LGPL-3
