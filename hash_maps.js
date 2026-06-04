import { LinkedList } from "./linked_list.js";

export const HashMap = (defaultCapacity = 16) => {
  let capacity = defaultCapacity;
  const loadFactor = 0.75;
  let buckets = new Array(defaultCapacity);

  function currentCapacity() {
    return capacity;
  }

  function hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
    }

    return hashCode;
  }

  function expand() {
    capacity *= 2;

    let oldEntries = entries();
    buckets = new Array(capacity);

    oldEntries.forEach((entry) => {
      set(entry[0], entry[1]);
    });
  }

  function atCapacity() {
    return length() > capacity * loadFactor;
  }

  function set(key, value) {
    let hashedKey = hash(key);
    let linkList = buckets[hashedKey];

    if (key === "hat") {
      console.log("hat", hashedKey);
    }

    if (linkList) {
      const keyNode = linkList.find(key);

      if (keyNode) {
        keyNode.value = value;
      } else {
        linkList.append(key, value);

        if (atCapacity()) {
          expand();
        }
      }
    } else {
      buckets[hashedKey] = new LinkedList();
      buckets[hashedKey].append(key, value);
    }
  }

  function get(key) {
    const hashedKey = hash(key);

    if (key === "hat") {
      console.log("hat", hashedKey);
    }

    const linkList = buckets[hashedKey];

    if (!linkList) {
      return null;
    }

    const keyNode = linkList.find(key);

    if (!keyNode) {
      return null;
    }

    return keyNode.value;
  }

  function has(key) {
    const hashedKey = hash(key);
    const linkList = buckets[hashedKey];

    if (!linkList) {
      return false;
    }

    if (!linkList.contains(key)) {
      return false;
    }

    return true;
  }

  function remove(key) {
    const hashedKey = hash(key);
    const linkList = buckets[hashedKey];

    if (!linkList) {
      return false;
    }

    const keyIndex = linkList.findIndex(key);

    if (!keyIndex && keyIndex !== 0) {
      return false;
    }

    linkList.removeAt(keyIndex);

    return true;
  }

  function length() {
    let totalLength = 0;

    buckets.forEach((linkList) => {
      totalLength += linkList.size();
    });

    return totalLength;
  }

  function clear() {
    buckets = new Array(defaultCapacity);
    capacity = defaultCapacity;
  }

  function keys() {
    let entryKeys = [];

    buckets.forEach((linkList) => {
      let head = linkList.head;

      if (head) {
        let currNode = head;

        while (currNode) {
          entryKeys.push(currNode.key);

          currNode = currNode.nextNode;
        }
      }
    });

    return entryKeys;
  }

  function values() {
    let entryValues = [];

    buckets.forEach((linkList) => {
      let head = linkList.head;

      if (head) {
        let currNode = head;

        while (currNode) {
          entryValues.push(currNode.value);

          currNode = currNode.nextNode;
        }
      }
    });

    return entryValues;
  }

  function entries() {
    let pairs = [];

    buckets.forEach((linkList) => {
      let head = linkList.head;

      if (head) {
        let currNode = head;

        while (currNode) {
          pairs.push([currNode.key, currNode.value]);

          currNode = currNode.nextNode;
        }
      }
    });

    return pairs;
  }

  return {
    set,
    get,
    has,
    clear,
    remove,
    length,
    keys,
    values,
    entries,
    currentCapacity,
  };
};
