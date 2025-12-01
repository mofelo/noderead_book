import { describe, it } from 'node:test';
import assert from 'node:assert';
import { Node } from '../src/Node.js';

describe('Node', () => {
  it('should create a node with id and data', () => {
    const node = new Node('test', { value: 42 });
    assert.strictEqual(node.id, 'test');
    assert.deepStrictEqual(node.data, { value: 42 });
    assert.strictEqual(node.parent, null);
    assert.strictEqual(node.children.length, 0);
  });

  it('should add child nodes', () => {
    const parent = new Node('parent');
    const child = new Node('child');
    
    parent.addChild(child);
    
    assert.strictEqual(parent.children.length, 1);
    assert.strictEqual(child.parent, parent);
  });

  it('should remove child nodes', () => {
    const parent = new Node('parent');
    const child = new Node('child');
    
    parent.addChild(child);
    const removed = parent.removeChild('child');
    
    assert.strictEqual(removed, child);
    assert.strictEqual(parent.children.length, 0);
    assert.strictEqual(child.parent, null);
  });

  it('should detect if node is root', () => {
    const root = new Node('root');
    const child = new Node('child');
    root.addChild(child);
    
    assert.strictEqual(root.isRoot(), true);
    assert.strictEqual(child.isRoot(), false);
  });

  it('should detect if node is leaf', () => {
    const parent = new Node('parent');
    const child = new Node('child');
    parent.addChild(child);
    
    assert.strictEqual(parent.isLeaf(), false);
    assert.strictEqual(child.isLeaf(), true);
  });

  it('should calculate depth correctly', () => {
    const root = new Node('root');
    const child = new Node('child');
    const grandchild = new Node('grandchild');
    
    root.addChild(child);
    child.addChild(grandchild);
    
    assert.strictEqual(root.getDepth(), 0);
    assert.strictEqual(child.getDepth(), 1);
    assert.strictEqual(grandchild.getDepth(), 2);
  });

  it('should get root node', () => {
    const root = new Node('root');
    const child = new Node('child');
    const grandchild = new Node('grandchild');
    
    root.addChild(child);
    child.addChild(grandchild);
    
    assert.strictEqual(grandchild.getRoot(), root);
  });

  it('should get siblings', () => {
    const parent = new Node('parent');
    const child1 = new Node('child1');
    const child2 = new Node('child2');
    const child3 = new Node('child3');
    
    parent.addChild(child1);
    parent.addChild(child2);
    parent.addChild(child3);
    
    const siblings = child2.getSiblings();
    assert.strictEqual(siblings.length, 2);
    assert.strictEqual(siblings.includes(child1), true);
    assert.strictEqual(siblings.includes(child3), true);
  });

  it('should get path from root', () => {
    const root = new Node('root');
    const child = new Node('child');
    const grandchild = new Node('grandchild');
    
    root.addChild(child);
    child.addChild(grandchild);
    
    const path = grandchild.getPath();
    assert.strictEqual(path.length, 3);
    assert.strictEqual(path[0], root);
    assert.strictEqual(path[1], child);
    assert.strictEqual(path[2], grandchild);
  });

  it('should convert to JSON', () => {
    const root = new Node('root', { value: 1 });
    const child = new Node('child', { value: 2 });
    root.addChild(child);
    
    const json = root.toJSON();
    assert.strictEqual(json.id, 'root');
    assert.strictEqual(json.data.value, 1);
    assert.strictEqual(json.children.length, 1);
    assert.strictEqual(json.children[0].id, 'child');
  });
});
