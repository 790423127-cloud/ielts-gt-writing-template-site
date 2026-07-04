# IELTS GT 写作固定模板学习站

这是一个可直接托管到 GitHub Pages 的静态网页项目。

## 文件

- `index.html`：页面入口
- `style.css`：页面样式
- `app.js`：页面交互
- `model_answers.js`：48 篇范文数据
- `templates_data.js`：5 套模板数据
- `subtype-ui.js`：题型标签数据

## 本地预览

```powershell
C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe -m http.server 49231 --bind 127.0.0.1 --directory .
```

打开：

```text
http://127.0.0.1:49231/
```

## GitHub Pages

上传到 GitHub 后，在仓库设置里打开 Pages：

1. Settings -> Pages
2. Source 选择 `Deploy from a branch`
3. Branch 选择 `main`，目录选择 `/ (root)`
4. 保存后等待 GitHub 生成访问地址
