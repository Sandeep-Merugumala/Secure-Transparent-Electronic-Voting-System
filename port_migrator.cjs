const fs = require('fs');
const path = require('path');

const projectRoot = '/Users/harini/Desktop/SE/Secure-Transparent-Electronic-Voting-System';

const filesToUpdate = [
  'backend-api/.env',
  'backend-api/app.js',
  'project-sys-admin/src/pages/AdminManagement.jsx',
  'project-sys-admin/src/pages/Settings.jsx',
  'project-sys-admin/src/pages/Dashboard.jsx',
  'project-sys-admin/src/pages/AuditLogs.jsx',
  'project-sys-admin/src/pages/UserIntegrity.jsx',
  'project-sys-admin/src/components/LifecycleController.jsx',
  'project-sys-admin/src/components/Header.jsx',
  'project-sys-admin/vite.config.js',
  'project-voter/vite.config.js',
  'project-voter-registration/vite.config.js',
  'project-observer/vite.config.js',
  'project-election-admin/src/components/CandidateMaster.jsx',
  'project-election-admin/vite.config.js'
];

let updatedCount = 0;

filesToUpdate.forEach(file => {
  const fullPath = path.join(projectRoot, file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    if (content.includes('5000')) {
      content = content.replace(/5000/g, '5001');
      fs.writeFileSync(fullPath, content, 'utf8');
      console.log(`Updated: ${file}`);
      updatedCount++;
    }
  } else {
    console.log(`NOT FOUND: ${file}`);
  }
});

console.log(`\nSuccess! Updated port in ${updatedCount} files.`);
