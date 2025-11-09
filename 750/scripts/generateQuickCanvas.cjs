/**
 * Quick Canvas Generator
 * Copy your story chapter connections here and run with: node generateQuickCanvas.js
 */

// Chapter connection data - update this if you modify the story
const storyStructure = {
  chapters: [
    // Format: { id, title, color, timedDecision, timeout, ending }
    { id: 1, title: "MISSION BRIEFING", color: "1" },
    { id: 2, title: "BUILDING ENTRANCE", color: "1" },
    { id: 3, title: "SCANNER HACK IN PROGRESS", color: "1" },
    { id: 4, title: "UNEXPECTED ENCOUNTER", color: "1" },
    { id: 5, title: "NAVIGATING TO DATA ROOM", color: "1" },
    { id: 6, title: "ARCHIVE ACCESS ATTEMPT", color: "1" },
    { id: 7, title: "SECURITY BREACH", color: "5", timedDecision: true, timeLimit: 8, timeout: 36 },
    { id: 8, title: "CONCEALED OBSERVATION", color: "5", timedDecision: true, timeLimit: 6, timeout: 37 },
    { id: 9, title: "CONFRONTATION", color: "1" },
    { id: 10, title: "KEYCARD ACQUIRED", color: "1" },
    { id: 11, title: "MOVING TO EXECUTIVE AREA", color: "1" },
    { id: 12, title: "EXECUTIVE OFFICES", color: "1" },
    { id: 13, title: "OPPORTUNITY PRESENTS ITSELF", color: "1" },
    { id: 14, title: "EMAIL DIVERSION SENT", color: "1" },
    { id: 15, title: "DEVELOPMENT CHAOS", color: "1" },
    { id: 16, title: "CTO'S OFFICE INFILTRATED", color: "1" },
    { id: 17, title: "CREDENTIAL HARVESTING", color: "1" },
    { id: 18, title: "IMMINENT RETURN", color: "5", timedDecision: true, timeLimit: 5, timeout: 38 },
    { id: 19, title: "RISKY EXTRACTION", color: "1" },
    { id: 20, title: "MISSION CRITICAL DATA ACQUIRED", color: "1" },
    { id: 21, title: "CAUTIOUS RETREAT", color: "1" },
    { id: 22, title: "CAUGHT IN THE ACT", color: "5", timedDecision: true, timeLimit: 4, timeout: 39 },
    { id: 23, title: "SITUATION CONTAINED", color: "1" },
    { id: 24, title: "FINAL DATA EXTRACTION", color: "1" },
    { id: 25, title: "DATA RETRIEVAL COMPLETE", color: "1" },
    { id: 26, title: "SECURITY BREACH DETECTED", color: "5", timedDecision: true, timeLimit: 6, timeout: 40 },
    { id: 27, title: "STEALTH EXTRACTION", color: "1" },
    { id: 28, title: "HOSTILE EXTRACTION", color: "1" },
    { id: 29, title: "QUIET ESCAPE ROUTE", color: "3", ending: true },
    { id: 30, title: "UNEXPECTED ALLY", color: "3", ending: true },
    { id: 31, title: "SECURITY DEFEATED", color: "1" },
    { id: 32, title: "FIGHTING RETREAT", color: "1" },
    { id: 33, title: "QUIET ESCAPE ENDING", color: "3", ending: true },
    { id: 34, title: "ROOFTOP EXTRACTION", color: "1" },
    { id: 35, title: "LOUD ESCAPE ENDING", color: "3", ending: true },
    { id: 36, title: "CAUGHT OFF GUARD", color: "4", timeout: true },
    { id: 37, title: "MISSED OPPORTUNITY", color: "4", timeout: true },
    { id: 38, title: "EXTRACTION WINDOW CLOSED", color: "4", timeout: true },
    { id: 39, title: "PANIC RESPONSE", color: "4", timeout: true },
    { id: 40, title: "INDECISION COSTS TIME", color: "4", timeout: true }
  ],
  
  connections: [
    // Regular story flow
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 5, label: "Be friendly / dismissive" },
    { from: 5, to: 6 },
    { from: 6, to: 7 },
    { from: 7, to: 8, label: "Hide" },
    { from: 7, to: 9, label: "Talk it out" },
    { from: 8, to: 10, label: "Pickpocket" },
    { from: 8, to: 11, label: "Don't risk it" },
    { from: 9, to: 11, label: "I'm Lost / Meet tech" },
    { from: 10, to: 12 },
    { from: 11, to: 12 },
    { from: 12, to: 13 },
    { from: 13, to: 14, label: "Email CTO" },
    { from: 13, to: 15, label: "Delete pipeline" },
    { from: 14, to: 16 },
    { from: 15, to: 16 },
    { from: 16, to: 17 },
    { from: 17, to: 18, label: "He's coming back" },
    { from: 17, to: 20, label: "Get admin" },
    { from: 18, to: 19, label: "Keep scanning" },
    { from: 18, to: 21, label: "Stop" },
    { from: 19, to: 22 },
    { from: 20, to: 24 },
    { from: 21, to: 24 },
    { from: 22, to: 23, label: "Incapacitate / Blackmail" },
    { from: 23, to: 24 },
    { from: 24, to: 25 },
    { from: 25, to: 26 },
    { from: 26, to: 27, label: "Keep cover" },
    { from: 26, to: 28, label: "Scuffle" },
    { from: 27, to: 29, label: "Special / Keycard" },
    { from: 27, to: 30, label: "Get help" },
    { from: 28, to: 31, label: "Loot keycard" },
    { from: 28, to: 32, label: "Get out" },
    { from: 31, to: 32 },
    { from: 32, to: 34 },
    { from: 34, to: 35 },
    
    // Timeout consequence paths (dashed in visualization)
    { from: 7, to: 36, label: "⏱️ TIMEOUT 8s", isTimeout: true },
    { from: 36, to: 9, label: "Bluff out" },
    { from: 36, to: 11, label: "Distract" },
    
    { from: 8, to: 37, label: "⏱️ TIMEOUT 6s", isTimeout: true },
    { from: 37, to: 12 },
    
    { from: 18, to: 38, label: "⏱️ TIMEOUT 5s", isTimeout: true },
    { from: 38, to: 24 },
    
    { from: 22, to: 39, label: "⏱️ TIMEOUT 4s", isTimeout: true },
    { from: 39, to: 28 },
    
    { from: 26, to: 40, label: "⏱️ TIMEOUT 6s", isTimeout: true },
    { from: 40, to: 32 }
  ]
};

// Generate Obsidian Canvas JSON
function generateCanvas() {
  const nodes = [];
  const edges = [];
  
  // Layout configuration
  const COLUMN_WIDTH = 400;
  const ROW_HEIGHT = 200;
  const NODE_WIDTH = 350;
  const NODE_HEIGHT = 150;
  
  // Create nodes
  storyStructure.chapters.forEach((chapter, index) => {
    let x, y;
    
    // Timeout chapters on the far right
    if (chapter.timeout) {
      const timeoutIndex = chapter.id - 36;
      x = COLUMN_WIDTH * 8;
      y = ROW_HEIGHT * timeoutIndex;
    } else {
      // Main story flow
      const col = Math.floor((chapter.id - 1) / 5);
      const row = (chapter.id - 1) % 5;
      x = col * COLUMN_WIDTH;
      y = row * ROW_HEIGHT;
    }
    
    // Build node text
    let text = `## ${chapter.id}: ${chapter.title}\n\n`;
    
    if (chapter.timedDecision) {
      text += `⏱️ **TIMED DECISION** (${chapter.timeLimit}s)\n`;
      text += `Timeout → Chapter ${chapter.timeout}\n`;
    }
    
    if (chapter.timeout) {
      text += `💀 **TIMEOUT CONSEQUENCE**\n`;
    }
    
    if (chapter.ending) {
      text += `✅ **ENDING**`;
    }
    
    nodes.push({
      id: chapter.id.toString(),
      type: "text",
      x,
      y,
      width: NODE_WIDTH,
      height: NODE_HEIGHT,
      color: chapter.color,
      text: text.trim()
    });
  });
  
  // Create edges
  storyStructure.connections.forEach((conn, index) => {
    const edge = {
      id: `edge-${index}`,
      fromNode: conn.from.toString(),
      fromSide: "right",
      toNode: conn.to.toString(),
      toSide: "left"
    };
    
    if (conn.label) {
      edge.label = conn.label;
    }
    
    if (conn.isTimeout) {
      edge.color = "4"; // Yellow for timeout paths
    }
    
    edges.push(edge);
  });
  
  return { nodes, edges };
}

// Save to file (requires Node.js)
const fs = require('fs');
const path = require('path');
const canvasData = generateCanvas();

const outputPath = path.join(__dirname, '..', 'Story Tree Updated.canvas');
fs.writeFileSync(outputPath, JSON.stringify(canvasData, null, 2), 'utf-8');

console.log('✅ Canvas file generated!');
console.log(`📁 Location: ${outputPath}`);
console.log(`📊 ${canvasData.nodes.length} nodes, ${canvasData.edges.length} edges`);
console.log('\n💡 Open "Story Tree Updated.canvas" in Obsidian to view!');
console.log('\nColor Legend:');
console.log('  🔵 Blue (1) = Normal chapter');
console.log('  🟡 Yellow (4) = Timeout consequence');
console.log('  🔴 Red (5) = Timed decision');
console.log('  🟢 Green (3) = Ending');
