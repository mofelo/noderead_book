import { Node, NodeReader } from '../src/index.js';

console.log('=== 节点阅读器示例 ===\n');

const root = new Node('root', { name: '根节点', value: 0 });

const child1 = new Node('child1', { name: '子节点1', value: 10 });
const child2 = new Node('child2', { name: '子节点2', value: 20 });
const child3 = new Node('child3', { name: '子节点3', value: 30 });

root.addChild(child1);
root.addChild(child2);
root.addChild(child3);

const grandchild1 = new Node('grandchild1', { name: '孙节点1', value: 100 });
const grandchild2 = new Node('grandchild2', { name: '孙节点2', value: 200 });
const grandchild3 = new Node('grandchild3', { name: '孙节点3', value: 300 });

child1.addChild(grandchild1);
child1.addChild(grandchild2);
child2.addChild(grandchild3);

const reader = new NodeReader(root);

console.log('1. 打印树结构：');
reader.print();

console.log('\n2. 树的深度：', reader.getDepth());
console.log('   树的节点总数：', reader.getSize());

console.log('\n3. 通过ID查找节点：');
const found = reader.findById('grandchild2');
console.log('   找到节点：', found ? `[${found.id}] ${found.data.name}` : '未找到');

console.log('\n4. 查找所有value大于50的节点：');
const filtered = reader.findByData((data) => data.value > 50);
filtered.forEach(node => {
  console.log(`   - [${node.id}] ${node.data.name}: ${node.data.value}`);
});

console.log('\n5. 获取所有叶子节点：');
const leaves = reader.getLeaves();
leaves.forEach(node => {
  console.log(`   - [${node.id}] ${node.data.name}`);
});

console.log('\n6. 广度优先遍历（BFS）：');
const bfsOrder = [];
reader.traverseBFS((node) => {
  bfsOrder.push(node.data.name);
});
console.log('   遍历顺序：', bfsOrder.join(' -> '));

console.log('\n7. 深度优先遍历（DFS-前序）：');
const dfsOrder = [];
reader.traverse((node) => {
  dfsOrder.push(node.data.name);
});
console.log('   遍历顺序：', dfsOrder.join(' -> '));

console.log('\n8. 获取节点路径：');
const path = grandchild2.getPath();
console.log('   从根到grandchild2的路径：');
path.forEach((node, index) => {
  console.log(`   ${'  '.repeat(index)}[${node.id}] ${node.data.name}`);
});

console.log('\n9. 获取兄弟节点：');
const siblings = grandchild2.getSiblings();
console.log(`   grandchild2的兄弟节点：`);
siblings.forEach(node => {
  console.log(`   - [${node.id}] ${node.data.name}`);
});

console.log('\n10. 克隆子树：');
const cloned = reader.clone(child1);
const clonedReader = new NodeReader(cloned);
console.log('   克隆的子树：');
clonedReader.print();

console.log('\n11. 转换为JSON：');
const json = root.toJSON();
console.log('   JSON表示：', JSON.stringify(json, null, 2));

console.log('\n12. 映射转换：');
const doubled = reader.map((node) => ({
  id: node.id,
  data: { ...node.data, value: node.data.value * 2 }
}));
console.log('   将所有value翻倍后的树：');
new NodeReader(doubled).print();

console.log('\n=== 示例完成 ===');
