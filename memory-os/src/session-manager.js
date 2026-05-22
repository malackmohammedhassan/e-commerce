import { promises as fs } from 'node:fs';
import path from 'node:path';

// Session Auto-Save and Auto-Recall System
// Automatically saves context at session boundaries and recalls on startup

export class SessionManager {
  constructor(runtimeDir) {
    this.runtimeDir = runtimeDir;
    this.sessionDir = path.join(runtimeDir, 'sessions');
    this.lastSessionPath = path.join(runtimeDir, 'last-session.json');
    this.sessionMetaPath = path.join(runtimeDir, 'session-meta.json');
  }

  async ensureReady() {
    await fs.mkdir(this.sessionDir, { recursive: true });
  }

  async startSession(sessionId = null) {
    await this.ensureReady();
    const id = sessionId || `session-${Date.now()}`;
    const sessionStartMeta = {
      sessionId: id,
      startTime: new Date().toISOString(),
      contextLoaded: false,
      contextsUsed: [],
      entriesCreated: [],
      episodesCreated: [],
      decisions: [],
      autoSaveTriggers: 0
    };

    await this.writeJSON(path.join(this.sessionDir, `${id}-meta.json`), sessionStartMeta);
    return sessionStartMeta;
  }

  async autoSaveContext(sessionId, contextData) {
    await this.ensureReady();
    const sessionMetaPath = path.join(this.sessionDir, `${sessionId}-meta.json`);
    
    try {
      const meta = await this.readJSON(sessionMetaPath);
      meta.lastContextSave = new Date().toISOString();
      meta.autoSaveTriggers = (meta.autoSaveTriggers || 0) + 1;
      meta.lastContextQuery = contextData.query;
      meta.lastContextResultCount = contextData.resultCount;

      await this.writeJSON(sessionMetaPath, meta);
      
      // Keep last context for quick recall
      const lastContextPath = path.join(this.sessionDir, `${sessionId}-last-context.json`);
      await this.writeJSON(lastContextPath, {
        timestamp: new Date().toISOString(),
        query: contextData.query,
        resultCount: contextData.resultCount,
        context: contextData.context.substring(0, 5000) // Store first 5k chars
      });
    } catch (error) {
      console.error('Failed to auto-save context:', error.message);
    }
  }

  async recordEntry(sessionId, entryId, entryData) {
    await this.ensureReady();
    const sessionMetaPath = path.join(this.sessionDir, `${sessionId}-meta.json`);
    
    try {
      const meta = await this.readJSON(sessionMetaPath);
      if (!meta.entriesCreated) meta.entriesCreated = [];
      meta.entriesCreated.push({ id: entryId, type: entryData.type, timestamp: new Date().toISOString() });
      await this.writeJSON(sessionMetaPath, meta);
    } catch (error) {
      console.error('Failed to record entry:', error.message);
    }
  }

  async recordDecision(sessionId, decision) {
    await this.ensureReady();
    const sessionMetaPath = path.join(this.sessionDir, `${sessionId}-meta.json`);
    
    try {
      const meta = await this.readJSON(sessionMetaPath);
      if (!meta.decisions) meta.decisions = [];
      meta.decisions.push({ text: decision, timestamp: new Date().toISOString() });
      await this.writeJSON(sessionMetaPath, meta);
    } catch (error) {
      console.error('Failed to record decision:', error.message);
    }
  }

  async endSession(sessionId, sessionSummary) {
    await this.ensureReady();
    const sessionMetaPath = path.join(this.sessionDir, `${sessionId}-meta.json`);
    
    try {
      const meta = await this.readJSON(sessionMetaPath);
      meta.endTime = new Date().toISOString();
      meta.summary = sessionSummary;
      meta.duration = new Date(meta.endTime).getTime() - new Date(meta.startTime).getTime();
      
      await this.writeJSON(sessionMetaPath, meta);
      
      // Save as last session for quick recall
      await this.writeJSON(this.lastSessionPath, {
        sessionId,
        endTime: meta.endTime,
        summary: sessionSummary,
        entriesCreated: meta.entriesCreated,
        decisions: meta.decisions
      });
    } catch (error) {
      console.error('Failed to end session:', error.message);
    }
  }

  async getLastSession() {
    try {
      return await this.readJSON(this.lastSessionPath);
    } catch {
      return null;
    }
  }

  async getSessionHistory(limit = 10) {
    await this.ensureReady();
    try {
      const files = await fs.readdir(this.sessionDir);
      const metaFiles = files
        .filter((f) => f.endsWith('-meta.json'))
        .sort()
        .reverse()
        .slice(0, limit);

      const sessions = [];
      for (const file of metaFiles) {
        try {
          const meta = await this.readJSON(path.join(this.sessionDir, file));
          sessions.push(meta);
        } catch (error) {
          console.error(`Failed to read ${file}:`, error.message);
        }
      }

      return sessions;
    } catch (error) {
      console.error('Failed to get session history:', error.message);
      return [];
    }
  }

  async getLastContext(sessionId) {
    try {
      return await this.readJSON(path.join(this.sessionDir, `${sessionId}-last-context.json`));
    } catch {
      return null;
    }
  }

  async autoRecallContext(_currentSessionId) {
    try {
      // Recall from the LAST completed session, not the just-started one
      const lastSession = await this.getLastSession();
      if (!lastSession?.sessionId) return null;
      const lastContext = await this.getLastContext(lastSession.sessionId);
      if (lastContext?.timestamp) {
        const ageHours = (Date.now() - new Date(lastContext.timestamp).getTime()) / 3600000;
        if (ageHours < 24) return lastContext;
      }
    } catch (error) {
      console.error('Failed to auto-recall context:', error.message);
    }
    return null;
  }

  async readJSON(filePath) {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  }

  async writeJSON(filePath, value) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  }

  async cleanup(keepSessions = 30) {
    await this.ensureReady();
    try {
      const files = await fs.readdir(this.sessionDir);
      const metaFiles = files.filter((f) => f.endsWith('-meta.json')).sort().reverse();

      // Remove old sessions beyond keepSessions limit
      for (const file of metaFiles.slice(keepSessions)) {
        const baseName = file.replace('-meta.json', '');
        await fs.rm(path.join(this.sessionDir, file), { force: true });
        await fs.rm(path.join(this.sessionDir, `${baseName}-last-context.json`), { force: true });
      }
    } catch (error) {
      console.error('Failed to cleanup sessions:', error.message);
    }
  }
}
