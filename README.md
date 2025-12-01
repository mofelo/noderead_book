# 节点阅读器 (Node Reader)

一个功能强大的树形数据结构节点阅读器，支持遍历、查询和操作树形节点。

## 功能特性

- ✅ 创建和管理树形结构
- ✅ 多种遍历方式（DFS前序/后序、BFS）
- ✅ 强大的节点查询功能
- ✅ 节点关系操作（父子、兄弟）
- ✅ 树的克隆、过滤和映射
- ✅ JSON序列化与反序列化
- ✅ 树的可视化打印

## 安装

```bash
git clone <repository-url>
cd node-reader
```

## 快速开始

### 基本使用

```javascript
import { Node, NodeReader } from './src/index.js';

// 创建节点
const root = new Node('root', { name: '根节点', value: 0 });
const child1 = new Node('child1', { name: '子节点1', value: 10 });
const child2 = new Node('child2', { name: '子节点2', value: 20 });

// 构建树结构
root.addChild(child1);
root.addChild(child2);

// 创建阅读器
const reader = new NodeReader(root);

// 打印树结构
reader.print();
```

### 运行示例

```bash
npm start
```

## API 文档

### Node 类

#### 构造函数
```javascript
new Node(id, data = {}, parent = null)
```

#### 方法

- `addChild(node)` - 添加子节点
- `removeChild(nodeOrId)` - 删除子节点
- `hasChildren()` - 是否有子节点
- `isRoot()` - 是否为根节点
- `isLeaf()` - 是否为叶子节点
- `getDepth()` - 获取节点深度
- `getRoot()` - 获取根节点
- `getSiblings()` - 获取兄弟节点
- `getPath()` - 获取从根到当前节点的路径
- `toJSON()` - 转换为JSON对象

### NodeReader 类

#### 构造函数
```javascript
new NodeReader(root)
```

#### 查询方法

- `findById(id, startNode = null)` - 通过ID查找节点
- `findOne(predicate, startNode = null)` - 查找满足条件的第一个节点
- `findAll(predicate, startNode = null)` - 查找所有满足条件的节点
- `findByData(predicate, startNode = null)` - 通过数据属性查找节点
- `getLeaves(startNode = null)` - 获取所有叶子节点
- `getNodesByLevel(level, startNode = null)` - 获取指定层级的节点

#### 遍历方法

- `traverse(callback, startNode = null, order = 'pre')` - 深度优先遍历（前序/后序）
- `traverseBFS(callback, startNode = null)` - 广度优先遍历
- `toArray(order = 'pre', startNode = null)` - 将树转换为数组

#### 转换方法

- `clone(startNode = null)` - 克隆节点及其子树
- `filter(predicate, startNode = null)` - 过滤节点
- `map(callback, startNode = null)` - 映射转换节点
- `fromJSON(json)` - 从JSON创建树结构

#### 工具方法

- `getDepth(startNode = null)` - 获取树的深度
- `getSize(startNode = null)` - 获取节点总数
- `print(startNode = null, prefix = '', isLast = true)` - 打印树结构

## 使用示例

### 查找节点

```javascript
// 通过ID查找
const node = reader.findById('child1');

// 通过条件查找
const nodes = reader.findAll(node => node.data.value > 50);

// 查找数据属性
const results = reader.findByData(data => data.name.includes('子节点'));
```

### 遍历树

```javascript
// 深度优先遍历（前序）
reader.traverse(node => {
  console.log(node.data.name);
}, null, 'pre');

// 广度优先遍历
reader.traverseBFS(node => {
  console.log(node.data.name);
});
```

### 树操作

```javascript
// 克隆树
const clonedTree = reader.clone();

// 过滤节点
const filtered = reader.filter(node => node.data.value > 0);

// 映射转换
const doubled = reader.map(node => ({
  id: node.id,
  data: { ...node.data, value: node.data.value * 2 }
}));
```

### JSON序列化

```javascript
// 转换为JSON
const json = root.toJSON();
console.log(JSON.stringify(json, null, 2));

// 从JSON创建
const newReader = new NodeReader();
newReader.fromJSON(json);
```

## 许可证

MIT
