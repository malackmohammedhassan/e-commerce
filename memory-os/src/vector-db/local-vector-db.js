export class LocalVectorDB {
  constructor(store) {
    this.store = store;
  }

  async upsert(entry) {
    return this.store.saveEntry(entry);
  }

  async delete(id) {
    return this.store.deleteEntry(id);
  }

  async list() {
    return this.store.loadEntries();
  }
}
