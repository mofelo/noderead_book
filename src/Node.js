export class Node {
  constructor(id, data = {}, parent = null) {
    this.id = id;
    this.data = data;
    this.parent = parent;
    this.children = [];
  }

  addChild(node) {
    if (!(node instanceof Node)) {
      throw new Error('Child must be an instance of Node');
    }
    node.parent = this;
    this.children.push(node);
    return node;
  }

  removeChild(nodeOrId) {
    const id = nodeOrId instanceof Node ? nodeOrId.id : nodeOrId;
    const index = this.children.findIndex(child => child.id === id);
    if (index !== -1) {
      this.children[index].parent = null;
      return this.children.splice(index, 1)[0];
    }
    return null;
  }

  hasChildren() {
    return this.children.length > 0;
  }

  isRoot() {
    return this.parent === null;
  }

  isLeaf() {
    return this.children.length === 0;
  }

  getDepth() {
    let depth = 0;
    let current = this;
    while (current.parent) {
      depth++;
      current = current.parent;
    }
    return depth;
  }

  getRoot() {
    let current = this;
    while (current.parent) {
      current = current.parent;
    }
    return current;
  }

  getSiblings() {
    if (!this.parent) return [];
    return this.parent.children.filter(child => child.id !== this.id);
  }

  getPath() {
    const path = [];
    let current = this;
    while (current) {
      path.unshift(current);
      current = current.parent;
    }
    return path;
  }

  toJSON() {
    return {
      id: this.id,
      data: this.data,
      children: this.children.map(child => child.toJSON())
    };
  }
}
