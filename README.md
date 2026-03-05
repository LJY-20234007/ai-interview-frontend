# AI模拟面试前端项目

这是一个使用Vue 3 + JavaScript开发的AI模拟面试前端项目。

## 技术栈
- Vue 3
- JavaScript
- axios (用于API调用)
- edgetts (用于语音合成)

## 项目结构
```
ai-interview-frontend/
├── src/
│   ├── components/  # 组件目录
│   ├── views/       # 页面目录
│   ├── utils/       # 工具函数目录
│   ├── App.vue      # 根组件
│   └── main.js      # 入口文件
├── index.html       # HTML入口
├── vite.config.js   # Vite配置
├── package.json     # 项目配置
└── README.md        # 项目说明
```

## 安装依赖
```bash
npm install
```

## 运行项目
```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 关于edgetts
edgetts是一个用于语音合成的库，本项目中作为后端服务调用说明。在实际使用中，你需要根据具体的后端API来集成语音合成功能。

## 注意事项
- 本项目使用JavaScript开发，不使用TypeScript
- 请确保已安装Node.js环境
- 如需连接后端API，请在utils目录中创建API相关的工具函数