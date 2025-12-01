import { Node } from './Node.js';

export class NodeReader {
  constructor(root) {
    if (root && !(root instanceof Node)) {
      throw new Error('Root must be an instance of Node');
    }
    this.root = root;
  }

  findById(id, startNode = null) {
    const node = startNode || this.root;
    if (!node) return null;
    
    if (node.id === id) return node;
    
    for (const child of node.children) {
      const found = this.findById(id, child);
      if (found) return found;
    }
    
    return null;
  }

  findByData(predicate, startNode = null) {
    const results = [];
    this.traverse(node => {
      if (predicate(node.data, node)) {
        results.push(node);
      }
    }, startNode);
    return results;
  }

  findOne(predicate, startNode = null) {
    const node = startNode || this.root;
    if (!node) return null;
    
    if (predicate(node)) return node;
    
    for (const child of node.children) {
      const found = this.findOne(predicate, child);
      if (found) return found;
    }
    
    return null;
  }

  findAll(predicate, startNode = null) {
    const results = [];
    this.traverse(node => {
      if (predicate(node)) {
        results.push(node);
      }
    }, startNode);
    return results;
  }

  traverse(callback, startNode = null, order = 'pre') {
    const node = startNode || this.root;
    if (!node) return;

    if (order === 'pre') {
      callback(node);
    }

    for (const child of node.children) {
      this.traverse(callback, child, order);
    }

    if (order === 'post') {
      callback(node);
    }
  }

  traverseBFS(callback, startNode = null) {
    const node = startNode || this.root;
    if (!node) return;

    const queue = [node];
    while (queue.length > 0) {
      const current = queue.shift();
      callback(current);
      queue.push(...current.children);
    }
  }

  getNodesByLevel(level, startNode = null) {
    const results = [];
    const node = startNode || this.root;
    if (!node) return results;

    if (level === 0) {
      return [node];
    }

    this.traverse(n => {
      if (n.getDepth() === level) {
        results.push(n);
      }
    }, node);

    return results;
  }

  getLeaves(startNode = null) {
    return this.findAll(node => node.isLeaf(), startNode);
  }

  getDepth(startNode = null) {
    const node = startNode || this.root;
    if (!node) return 0;
    
    if (node.isLeaf()) return 0;
    
    return 1 + Math.max(...node.children.map(child => this.getDepth(child)));
  }

  getSize(startNode = null) {
    let count = 0;
    this.traverse(() => count++, startNode);
    return count;
  }

  print(startNode = null, prefix = '', isLast = true) {
    const node = startNode || this.root;
    if (!node) return;

    console.log(prefix + (isLast ? '└── ' : '├── ') + `[${node.id}] ${JSON.stringify(node.data)}`);
    
    const children = node.children;
    children.forEach((child, index) => {
      const isLastChild = index === children.length - 1;
      this.print(child, prefix + (isLast ? '    ' : '│   '), isLastChild);
    });
  }

  clone(startNode = null) {
    const node = startNode || this.root;
    if (!node) return null;

    const newNode = new Node(node.id, { ...node.data });
    
    for (const child of node.children) {
      const clonedChild = this.clone(child);
      newNode.addChild(clonedChild);
    }

    return newNode;
  }

  filter(predicate, startNode = null) {
    const node = startNode || this.root;
    if (!node || !predicate(node)) return null;

    const newNode = new Node(node.id, { ...node.data });
    
    for (const child of node.children) {
      const filteredChild = this.filter(predicate, child);
      if (filteredChild) {
        newNode.addChild(filteredChild);
      }
    }

    return newNode;
  }

  map(callback, startNode = null) {
    const node = startNode || this.root;
    if (!node) return null;

    const result = callback(node);
    const newNode = new Node(result.id || node.id, result.data || node.data);
    
    for (const child of node.children) {
      const mappedChild = this.map(callback, child);
      if (mappedChild) {
        newNode.addChild(mappedChild);
      }
    }

    return newNode;
  }

  toArray(order = 'pre', startNode = null) {
    const results = [];
    if (order === 'bfs') {
      this.traverseBFS(node => results.push(node), startNode);
    } else {
      this.traverse(node => results.push(node), startNode, order);
    }
    return results;
  }

  fromJSON(json) {
    if (!json) return null;
    
    const node = new Node(json.id, json.data || {});
    
    if (json.children && Array.isArray(json.children)) {
      for (const childData of json.children) {
        const child = this.fromJSON(childData);
        if (child) {
          node.addChild(child);
        }
      }
    }
    
    this.root = node;
    return node;
  }
}
