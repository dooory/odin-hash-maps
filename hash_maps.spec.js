import { HashMap } from "./hash_maps.js";

let myHashMap;

beforeEach(() => {
  myHashMap = HashMap();
});

describe("HashMap set()", () => {
  it("Set the value of an element", () => {
    myHashMap.set("John", "Test123");

    expect(myHashMap.get("John")).toBe("Test123");
  });

  it("Updates the value of an element", () => {
    myHashMap.set("John", "Test123");
    expect(myHashMap.get("John")).toBe("Test123");

    myHashMap.set("John", "NewTestValue");
    expect(myHashMap.get("John")).toBe("NewTestValue");
  });

  it("Set the value of a key value pair, even when a collision occures", () => {
    myHashMap.set("TestKey", "MyValue1");
    myHashMap.set("Helloo", "MyValue2");

    expect(myHashMap.get("Helloo")).toBe("MyValue2");
  });

  it("Update the value of a key value pair, even when a collision occures", () => {
    myHashMap.set("TestKey", "MyValue1");
    myHashMap.set("Helloo", "MyValue2");
    myHashMap.set("Helloo", "MyValue3");

    expect(myHashMap.get("Helloo")).toBe("MyValue3");
  });
});

describe("HashMap has()", () => {
  it("Returns true for an existing key", () => {
    myHashMap.set("AnotherKey", "RandomValue");
    expect(myHashMap.has("AnotherKey")).toBe(true);
  });

  it("Returns false for a non-existent key", () => {
    expect(myHashMap.has("RandomKey")).toBe(false);
  });
});

describe("HashMap remove()", () => {
  it("Removes entry with specified key", () => {
    myHashMap.set("DisposableKey", "ItsValue");

    expect(myHashMap.remove("DisposableKey")).toBe(true);
  });

  it("Returns false when attempting to remove non-existent entry", () => {
    expect(myHashMap.remove("NonExistentKey")).toBe(false);
  });

  it("Removes entry from bucket with multiple entries", () => {
    myHashMap.set("Key1", "Value1");
    myHashMap.set("Key2", "Value2");

    expect(myHashMap.remove("Key2")).toBe(true);
  });
});

describe("HashMap length()", () => {
  it("Returns the number of stored keys", () => {
    myHashMap.set("Jon", "Jon");
    myHashMap.set("John", "John");
    myHashMap.set("Johnny", "Johnny");

    expect(myHashMap.length()).toBeCloseTo(3);
  });
});

describe("HashMap clear()", () => {
  it("Removes all entries in a hash map", () => {
    myHashMap.set("Sam", "Sam");
    myHashMap.set("Samantha", "Samantha");
    myHashMap.set("Sammy", "Sammy");

    myHashMap.clear();

    expect(myHashMap.get("Sam")).toBeNull();
    expect(myHashMap.get("Samantha")).toBeNull();
    expect(myHashMap.get("Sammy")).toBeNull();
    expect(myHashMap.length()).toBeCloseTo(0);
  });
});

describe("HashMap keys()", () => {
  it("Returns all keys in an array", () => {
    myHashMap.set("Key1", "Value1");
    myHashMap.set("Key2", "Value2");
    myHashMap.set("Key3", "Value3");

    expect(myHashMap.keys()).toEqual(
      expect.arrayContaining(["Key1", "Key2", "Key3"]),
    );
  });
});

describe("HashMap values()", () => {
  it("Returns all values in an array", () => {
    myHashMap.set("Key1", "Value1");
    myHashMap.set("Key2", "Value2");
    myHashMap.set("Key3", "Value3");

    expect(myHashMap.values()).toEqual(
      expect.arrayContaining(["Value1", "Value2", "Value3"]),
    );
  });
});

describe("HashMap entries()", () => {
  it("Returns all key value pairs in an array", () => {
    myHashMap.set("Key1", "Value1");
    myHashMap.set("Key2", "Value2");
    myHashMap.set("Key3", "Value3");

    expect(myHashMap.entries()).toEqual(
      expect.arrayContaining([
        ["Key1", "Value1"],
        ["Key2", "Value2"],
        ["Key3", "Value3"],
      ]),
    );
  });
});

describe("HashMap capacity", () => {
  it("Doesn't expand HashMap when updating entries at full capacity", () => {
    myHashMap.set("apple", "red");
    myHashMap.set("banana", "yellow");
    myHashMap.set("carrot", "orange");
    myHashMap.set("dog", "brown");
    myHashMap.set("elephant", "gray");
    myHashMap.set("frog", "green");
    myHashMap.set("grape", "purple");
    myHashMap.set("hat", "black");
    myHashMap.set("ice cream", "white");
    myHashMap.set("jacket", "blue");
    myHashMap.set("kite", "pink");
    myHashMap.set("lion", "golden");

    myHashMap.set("lion", "hello");
    myHashMap.set("kite", "gray");

    expect(myHashMap.currentCapacity()).toBeCloseTo(16);
  });

  it("Increases capacity once load level exceeds loadFactor", () => {
    myHashMap.set("apple", "red");
    myHashMap.set("banana", "yellow");
    myHashMap.set("carrot", "orange");
    myHashMap.set("dog", "brown");
    myHashMap.set("elephant", "gray");
    myHashMap.set("frog", "green");
    myHashMap.set("grape", "purple");
    myHashMap.set("hat", "black");
    myHashMap.set("ice cream", "white");
    myHashMap.set("jacket", "blue");
    myHashMap.set("kite", "pink");
    myHashMap.set("lion", "golden");
    myHashMap.set("jandel", "magenta");

    expect(myHashMap.currentCapacity()).toBeCloseTo(32);
    expect(myHashMap.currentCapacity() * 0.75).toBeGreaterThan(
      myHashMap.length(),
    );
    expect(myHashMap.get("hat")).toBe("black");
  });
});
