import { describe, it } from 'node:test';
import assert from 'node:assert';
import { Node, NodeReader } from '../src/index.js';

describe('NodeReader', () => {
  function createTestTree() {
    const root = new Node('root', { value: 0 });
    const child1 = new Node('child1', { value: 10 });
    const child2 = new Node('child2', { value: 20 });
    const grandchild1 = new Node('grandchild1', { value: 100 });
    const grandchild2 = new Node('grandchild2', { value: 200 });
    
    root.addChild(child1);
    root.addChild(child2);
    child1.addChild(grandchild1);
    child1.addChild(grandchild2);
    
    return { root, child1, child2, grandchild1, grandchild2 };
  }

  it('should create a NodeReader with root', () => {
    const root = new Node('root');
    const reader = new NodeReader(root);
    assert.strictEqual(reader.root, root);
  });

  it('should find node by id', () => {
    const { root, grandchild1 } = createTestTree();
    const reader = new NodeReader(root);
    
    const found = reader.findById('grandchild1');
    assert.strictEqual(found, grandchild1);
  });

  it('should find nodes by data predicate', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const results = reader.findByData(data => data.value >= 100);
    assert.strictEqual(results.length, 2);
  });

  it('should find one node with predicate', () => {
    const { root, child1 } = createTestTree();
    const reader = new NodeReader(root);
    
    const found = reader.findOne(node => node.data.value === 10);
    assert.strictEqual(found, child1);
  });

  it('should find all nodes with predicate', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const results = reader.findAll(node => node.data.value > 0);
    assert.strictEqual(results.length, 4);
  });

  it('should traverse in pre-order', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const visited = [];
    reader.traverse(node => visited.push(node.id), null, 'pre');
    
    assert.deepStrictEqual(visited, ['root', 'child1', 'grandchild1', 'grandchild2', 'child2']);
  });

  it('should traverse in post-order', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const visited = [];
    reader.traverse(node => visited.push(node.id), null, 'post');
    
    assert.deepStrictEqual(visited, ['grandchild1', 'grandchild2', 'child1', 'child2', 'root']);
  });

  it('should traverse in BFS order', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const visited = [];
    reader.traverseBFS(node => visited.push(node.id));
    
    assert.deepStrictEqual(visited, ['root', 'child1', 'child2', 'grandchild1', 'grandchild2']);
  });

  it('should get nodes by level', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const level0 = reader.getNodesByLevel(0);
    const level1 = reader.getNodesByLevel(1);
    const level2 = reader.getNodesByLevel(2);
    
    assert.strictEqual(level0.length, 1);
    assert.strictEqual(level1.length, 2);
    assert.strictEqual(level2.length, 2);
  });

  it('should get all leaves', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const leaves = reader.getLeaves();
    assert.strictEqual(leaves.length, 3);
  });

  it('should calculate tree depth', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const depth = reader.getDepth();
    assert.strictEqual(depth, 2);
  });

  it('should calculate tree size', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const size = reader.getSize();
    assert.strictEqual(size, 5);
  });

  it('should clone tree', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const cloned = reader.clone();
    assert.notStrictEqual(cloned, root);
    assert.strictEqual(cloned.id, root.id);
    assert.strictEqual(cloned.children.length, root.children.length);
  });

  it('should filter tree', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const filtered = reader.filter(node => node.data.value < 100);
    const filteredReader = new NodeReader(filtered);
    
    assert.strictEqual(filteredReader.getSize(), 3);
  });

  it('should map tree', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const mapped = reader.map(node => ({
      id: node.id,
      data: { value: node.data.value * 2 }
    }));
    
    assert.strictEqual(mapped.data.value, 0);
    assert.strictEqual(mapped.children[0].data.value, 20);
  });

  it('should convert to array', () => {
    const { root } = createTestTree();
    const reader = new NodeReader(root);
    
    const arr = reader.toArray();
    assert.strictEqual(arr.length, 5);
  });

  it('should create tree from JSON', () => {
    const json = {
      id: 'root',
      data: { value: 1 },
      children: [
        { id: 'child1', data: { value: 2 }, children: [] },
        { id: 'child2', data: { value: 3 }, children: [] }
      ]
    };
    
    const reader = new NodeReader();
    const root = reader.fromJSON(json);
    
    assert.strictEqual(root.id, 'root');
    assert.strictEqual(root.children.length, 2);
    assert.strictEqual(root.children[0].id, 'child1');
  });
});
