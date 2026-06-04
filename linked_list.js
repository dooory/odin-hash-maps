class Node {
  constructor(key = null, value = null, nextNode = null) {
    this.key = key;
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {}

  append(key, value) {
    const newNode = new Node(key, value);

    if (!this.head) {
      this.head = newNode;

      return;
    }

    if (!this.tail) {
      this.tail = newNode;
      this.head.nextNode = newNode;

      return;
    }

    const oldTail = this.tail;
    oldTail.nextNode = newNode;
    this.tail = newNode;
  }

  prepend(key, value) {
    const newNode = new Node(key, value);

    if (!this.head) {
      this.head = newNode;

      return;
    }

    const oldHead = this.head;

    if (!this.tail) {
      this.tail = oldHead;
    }

    this.head = newNode;
    newNode.nextNode = oldHead;
  }

  size() {
    if (!this.head) {
      return;
    }

    let nodeCount = 0;

    let currNode = this.head;

    while (currNode) {
      nodeCount += 1;

      currNode = currNode.nextNode;
    }

    return nodeCount;
  }

  at(index) {
    if (!this.head && !this.tail) {
      return undefined;
    }

    let currNode = this.head;

    for (let i = 0; i < index; i++) {
      if (!currNode.nextNode) {
        return undefined;
      }

      currNode = currNode.nextNode;
    }

    return currNode;
  }

  pop() {
    if (!this.head) {
      return undefined;
    }

    const oldHead = this.head;
    this.head = oldHead.nextNode;

    return oldHead;
  }

  contains(key) {
    if (!this.head) {
      return false;
    }

    let currNode = this.head;

    while (currNode) {
      if (currNode.key === key) {
        return true;
      }

      currNode = currNode.nextNode;
    }

    return false;
  }

  find(key) {
    if (!this.head) {
      return undefined;
    }

    let currNode = this.head;

    while (currNode) {
      if (currNode.key === key) {
        return currNode;
      }

      currNode = currNode.nextNode;
    }

    return null;
  }

  findIndex(key) {
    if (!this.head) {
      return -1;
    }

    let currNode = this.head;
    let index = 0;

    while (currNode) {
      if (currNode.key === key) {
        return index;
      }

      index += 1;
      currNode = currNode.nextNode;
    }

    return -1;
  }

  toString() {
    if (!this.head) {
      return "";
    }

    let currNode = this.head;
    let array = [];

    while (currNode) {
      array.push(`${currNode.key} : ${currNode.value}`);

      currNode = currNode.nextNode;
    }

    return `( ${array.join(" ) -> ( ")} ) -> null`;
  }

  #getNodeAtIndex(index) {
    let node = this.head;
    let currIndex = 0;

    while (currIndex !== index) {
      if (!node) {
        return undefined;
      }
      currIndex += 1;
      node = node.nextNode;
    }

    return node;
  }

  insertAt(index, ...values) {
    if (!this.head) {
      throw new RangeError(`Index <${index}> is out of bounds`);
    }

    let prevIndexNode = this.#getNodeAtIndex(index - 1);

    if (!prevIndexNode) {
      throw new RangeError(`Index <${index}> is out of bounds`);
    }

    let oldNextNode = prevIndexNode.nextNode;

    let lastNewNode = new Node(values[0]);
    prevIndexNode.nextNode = lastNewNode;

    for (let i = 1; i < values.length; i++) {
      let currNewNode = new Node(values[i]);

      lastNewNode.nextNode = currNewNode;
      lastNewNode = currNewNode;
    }

    lastNewNode.nextNode = oldNextNode;
  }

  removeAt(index) {
    if (!this.head) {
      throw new RangeError(`Index <${index}> is out of bounds`);
    }

    let indexNode = this.#getNodeAtIndex(index);
    let prevIndexNode = this.#getNodeAtIndex(index - 1);

    if (this.head === indexNode) {
      if (indexNode.nextNode) {
        if (indexNode.nextNode === this.tail) {
          this.tail = null;
        }

        this.head = indexNode.nextNode;
      } else {
        this.head = null;
      }

      return;
    }

    if (this.tail === indexNode) {
      if (prevIndexNode !== this.head) {
        this.tail = prevIndexNode;
      } else {
        this.tail = null;
      }

      return;
    }

    if (!indexNode) {
      throw new RangeError(`Index <${index}> is out of bounds`);
    }

    prevIndexNode.nextNode = indexNode.nextNode;
    indexNode.nextNode = null;
  }
}
