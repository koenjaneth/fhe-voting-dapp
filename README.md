# FHE Voting DApp

一个基于 FHEVM (Fully Homomorphic Encryption Virtual Machine) 的隐私投票 DApp，支持加密投票和结果解密。

## 🌟 特性

- **隐私投票**: 使用 FHEVM 技术实现完全同态加密投票
- **一键切换**: 开发模式使用本地 mock，生产环境使用真实 Relayer
- **简单易用**: 创建、投票、查看历史与详情，一站式体验
- **多语言支持**: 支持中文和英文界面
- **响应式设计**: 支持桌面和移动设备
- **深色模式**: 支持明暗主题切换

## 🏗️ 项目结构

```
├── fhevm-hardhat-template/     # 智能合约部分
│   ├── contracts/              # Solidity 合约
│   ├── deploy/                 # 部署脚本
│   ├── test/                   # 测试文件
│   └── hardhat.config.ts       # Hardhat 配置
├── voting-frontend/            # 前端应用
│   ├── app/                    # Next.js App Router
│   ├── components/             # React 组件
│   ├── hooks/                  # 自定义 Hooks
│   ├── fhevm/                  # FHEVM 集成
│   ├── abi/                    # 合约 ABI 和地址
│   └── out/                    # 静态构建输出
└── frontend/                   # 参考前端项目
```

## 🚀 快速开始

### 1. 安装依赖

```bash
# 安装合约依赖
cd fhevm-hardhat-template
npm install

# 安装前端依赖
cd ../voting-frontend
npm install
```

### 2. 部署合约

#### 本地开发
```bash
# 启动 Hardhat 节点
cd fhevm-hardhat-template
npx hardhat node

# 部署合约
npx hardhat deploy --network localhost
```

#### Sepolia 测试网
```bash
# 设置环境变量
export MNEMONIC="your_mnemonic_phrase"
export INFURA_API_KEY="your_infura_key"

# 部署到 Sepolia
npx hardhat deploy --network sepolia
```

### 3. 启动前端

#### 开发模式 (Mock)
```bash
cd voting-frontend
npm run dev:mock
```

#### 开发模式 (真实 Relayer)
```bash
cd voting-frontend
npm run dev
```

#### 构建静态文件
```bash
cd voting-frontend
npm run build:static
```

## 🔧 技术栈

### 智能合约
- **Solidity 0.8.27**
- **FHEVM**: 完全同态加密虚拟机
- **Hardhat**: 开发环境
- **Ethers.js**: 区块链交互

### 前端
- **Next.js 15**: React 框架
- **TypeScript**: 类型安全
- **Tailwind CSS**: 样式框架
- **FHEVM SDK**: 加密功能集成

## 📱 功能说明

### 创建提案
- 填写提案标题和描述
- 设置投票开始和结束时间
- 支持中英文输入

### 投票功能
- 加密投票（支持/反对）
- 每个地址只能投票一次
- 时间窗口限制

### 结果查看
- 加密投票结果解密
- 投票历史记录
- 我的提案管理

## 🌐 网络支持

- **Sepolia 测试网**: 生产环境，使用真实 FHEVM Relayer
- **本地 Hardhat**: 开发环境，使用 Mock 模式

## 📄 合约地址

### Sepolia 测试网
- **FHEVoting**: `0x259F3E6389cB14047ddC01fe4127A9d13FEd37f1`
- **FHECounter**: `0x6AdE6B4297Ec10aa469a3001b3944868047c9bE9`

## 🔐 安全特性

- **完全同态加密**: 投票过程完全加密
- **隐私保护**: 只有授权用户才能解密结果
- **防重放**: 每个地址只能投票一次
- **时间限制**: 严格的投票时间窗口

## 📚 文档

- [部署说明](voting-frontend/DEPLOYMENT.md)
- [FHEVM 文档](https://docs.zama.ai/fhevm)
- [Hardhat 文档](https://hardhat.org/docs)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
