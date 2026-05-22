export class MemoryRegistry {
  constructor(store) {
    this.store = store;
  }

  async addEntry(entry) {
    return this.store.saveEntry(entry);
  }

  async addEpisode(episode) {
    return this.store.saveEpisode(episode);
  }

  async removeEntry(id) {
    return this.store.deleteEntry(id);
  }

  async listEntries() {
    return this.store.loadEntries();
  }

  async listEpisodes() {
    return this.store.loadEpisodes();
  }

  async snapshot() {
    return this.store.snapshot();
  }
}
