import { isMockDb, mockCollections } from './db.js';

function evaluateQuery(item, query) {
  if (!query) return true;
  return Object.keys(query).every(key => {
    if (key === '$or') {
      if (!Array.isArray(query.$or)) return true;
      return query.$or.some(cond => evaluateQuery(item, cond));
    }
    const val = query[key];
    const itemVal = item[key];

    // Handle regex
    if (val && typeof val === 'object') {
      if (val instanceof RegExp) {
        return val.test(itemVal || '');
      }
      if (val.hasOwnProperty('$regex')) {
        const flags = val.$options || '';
        const regex = new RegExp(val.$regex, flags);
        return regex.test(itemVal || '');
      }
    }

    // Direct match (convert ObjectId to String if comparing references)
    const itemStr = itemVal && itemVal.toString ? itemVal.toString() : itemVal;
    const valStr = val && val.toString ? val.toString() : val;
    return itemStr === valStr;
  });
}

class MockQuery {
  constructor(results) {
    this.results = [...results];
  }

  sort(sortObj) {
    if (!sortObj) return this;
    const key = Object.keys(sortObj)[0];
    const order = sortObj[key]; // 1 / 'asc' = ascending, -1 / 'desc' = descending
    this.results.sort((a, b) => {
      let valA = a[key];
      let valB = b[key];

      if (valA instanceof Date) valA = valA.getTime();
      if (valB instanceof Date) valB = valB.getTime();

      if (valA === undefined || valA === null) return 1;
      if (valB === undefined || valB === null) return -1;

      if (valA < valB) return order === -1 || order === 'desc' ? 1 : -1;
      if (valA > valB) return order === -1 || order === 'desc' ? -1 : 1;
      return 0;
    });
    return this;
  }

  skip(n) {
    if (typeof n === 'number') {
      this.results = this.results.slice(n);
    }
    return this;
  }

  limit(n) {
    if (typeof n === 'number') {
      this.results = this.results.slice(0, n);
    }
    return this;
  }

  select() {
    // Return self to avoid errors if chain includes select()
    return this;
  }

  // Support async/await (.then)
  then(onfulfilled, onrejected) {
    return Promise.resolve(this.results).then(onfulfilled, onrejected);
  }
}

export function makeModel(modelName, mongooseModel) {
  const collectionName = modelName.toLowerCase() + 's';
  const getCollection = () => mockCollections[collectionName];

  class MockDocument {
    constructor(data) {
      Object.assign(this, data);
      if (!this._id) {
        this._id = Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
      }
      if (!this.createdAt) this.createdAt = new Date();
      if (!this.updatedAt) this.updatedAt = new Date();
    }

    async save() {
      this.updatedAt = new Date();
      const col = getCollection();
      const idx = col.findIndex(item => item._id === this._id);
      if (idx !== -1) {
        col[idx] = { ...this };
      } else {
        col.push({ ...this });
      }
      return this;
    }

    toObject() {
      return { ...this };
    }

    toJSON() {
      return { ...this };
    }
  }

  return {
    isMock: true,

    async findOne(query) {
      if (!isMockDb) {
        return mongooseModel.findOne(query);
      }
      const col = getCollection();
      const match = col.find(item => evaluateQuery(item, query));
      return match ? new MockDocument(match) : null;
    },

    async findById(id) {
      if (!isMockDb) {
        return mongooseModel.findById(id);
      }
      const col = getCollection();
      const match = col.find(item => item._id.toString() === id?.toString());
      return match ? new MockDocument(match) : null;
    },

    find(query) {
      if (!isMockDb) {
        return mongooseModel.find(query);
      }
      const col = getCollection();
      const matches = col.filter(item => evaluateQuery(item, query));
      // Map to MockDocuments so save() is available if they edit an item in a loop
      const docs = matches.map(item => new MockDocument(item));
      return new MockQuery(docs);
    },

    async create(data) {
      if (!isMockDb) {
        return mongooseModel.create(data);
      }
      const doc = new MockDocument(data);
      await doc.save();
      return doc;
    },

    async findByIdAndUpdate(id, updateData, options = {}) {
      if (!isMockDb) {
        return mongooseModel.findByIdAndUpdate(id, updateData, options);
      }
      const col = getCollection();
      const idx = col.findIndex(item => item._id.toString() === id?.toString());
      if (idx === -1) return null;

      const current = col[idx];
      let updated = { ...current };

      if (updateData.$set) {
        Object.assign(updated, updateData.$set);
      } else {
        Object.assign(updated, updateData);
      }

      updated.updatedAt = new Date();
      col[idx] = updated;
      return new MockDocument(updated);
    },

    async findByIdAndDelete(id) {
      if (!isMockDb) {
        return mongooseModel.findByIdAndDelete(id);
      }
      const col = getCollection();
      const idx = col.findIndex(item => item._id.toString() === id?.toString());
      if (idx === -1) return null;
      const deleted = col.splice(idx, 1)[0];
      return new MockDocument(deleted);
    },

    async countDocuments(query) {
      if (!isMockDb) {
        return mongooseModel.countDocuments(query);
      }
      const col = getCollection();
      const matches = col.filter(item => evaluateQuery(item, query));
      return matches.length;
    }
  };
}
