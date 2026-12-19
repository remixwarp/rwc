# 超级重构插件广场 — 用户插件包

本目录存放用户通过[超级重构插件广场](https://rw-c.pages.dev/plugin-plaza/)上传的插件包。

每个插件一个子目录：`plugins/{pluginId}/`，内含 `plugin.zip`（用户上传的插件包，其中 `plugin.json` 需满足 `format=sr-ext-plugin`、`version=1`）与 `meta.json`（名称/作者/描述/图标/扩展名等信息，图标由插件包内 `plugin.json` 自动读取）。
