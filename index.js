#!/usr/bin/env node

const { program } = require('commander');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const Handlebars = require('handlebars');
const chalk = require('chalk');
const { glob } = require('glob');

// Find the root of the prompt library
const findRoot = () => {
  let dir = __dirname;
  while (dir !== '/') {
    if (fs.existsSync(path.join(dir, 'categories'))) {
      return dir;
    }
    dir = path.dirname(dir);
  }
  // Default to parent of cli directory
  return path.dirname(__dirname);
};

const ROOT = findRoot();
const CATEGORIES_DIR = path.join(ROOT, 'categories');
const FRAGMENTS_DIR = path.join(ROOT, 'fragments');
const COMPOSITES_DIR = path.join(ROOT, 'composites');

// Parse frontmatter from markdown file
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (match) {
    try {
      const frontmatter = yaml.load(match[1]);
      const body = match[2];
      return { frontmatter, body };
    } catch (e) {
      return { frontmatter: {}, body: content };
    }
  }
  return { frontmatter: {}, body: content };
}

// Extract the prompt section from markdown
function extractPrompt(body) {
  const promptMatch = body.match(/## Prompt\n\n```[^\n]*\n([\s\S]*?)```/);
  if (promptMatch) {
    return promptMatch[1].trim();
  }
  // Fallback: return everything after "## Prompt"
  const fallbackMatch = body.match(/## Prompt\n\n([\s\S]*?)(?=\n## |$)/);
  if (fallbackMatch) {
    return fallbackMatch[1].trim();
  }
  return null;
}

// Find all prompts
async function findPrompts() {
  const prompts = [];
  const files = await glob('**/*.md', { cwd: CATEGORIES_DIR });
  
  for (const file of files) {
    if (file.startsWith('_')) continue; // Skip category overviews
    
    const fullPath = path.join(CATEGORIES_DIR, file);
    const content = fs.readFileSync(fullPath, 'utf-8');
    const { frontmatter } = parseFrontmatter(content);
    
    if (frontmatter.id) {
      prompts.push({
        id: frontmatter.id,
        category: path.dirname(file),
        file: file,
        path: fullPath,
        ...frontmatter
      });
    }
  }
  
  return prompts;
}

// List command
async function listPrompts(options) {
  const prompts = await findPrompts();
  
  if (options.category) {
    const filtered = prompts.filter(p => p.category === options.category);
    if (filtered.length === 0) {
      console.log(chalk.yellow(`No prompts found in category: ${options.category}`));
      return;
    }
    console.log(chalk.bold(`\nPrompts in ${options.category}:\n`));
    filtered.forEach(p => {
      console.log(`  ${chalk.green(p.id)} - ${p.tags?.join(', ') || 'no tags'}`);
    });
  } else {
    // Group by category
    const byCategory = {};
    prompts.forEach(p => {
      if (!byCategory[p.category]) byCategory[p.category] = [];
      byCategory[p.category].push(p);
    });
    
    console.log(chalk.bold('\nAvailable Prompts:\n'));
    Object.keys(byCategory).sort().forEach(cat => {
      console.log(chalk.blue(`${cat}/`));
      byCategory[cat].forEach(p => {
        console.log(`  ${chalk.green(p.id)}`);
      });
    });
  }
  
  console.log(chalk.dim(`\nUse 'prompt-lib get <id>' to view a prompt`));
}

// Get command
async function getPrompt(id, options) {
  const prompts = await findPrompts();
  const prompt = prompts.find(p => p.id === id);
  
  if (!prompt) {
    console.log(chalk.red(`Prompt not found: ${id}`));
    console.log(chalk.dim('Use "prompt-lib list" to see available prompts'));
    process.exit(1);
  }
  
  const content = fs.readFileSync(prompt.path, 'utf-8');
  const { frontmatter, body } = parseFrontmatter(content);
  
  if (options.full) {
    // Output full markdown
    console.log(content);
    return;
  }
  
  if (options.meta) {
    // Output just metadata
    console.log(chalk.bold('\nMetadata:\n'));
    console.log(yaml.dump(frontmatter));
    return;
  }
  
  // Extract and expand prompt
  let promptText = extractPrompt(body);
  
  if (!promptText) {
    console.log(chalk.yellow('No prompt section found in this file'));
    console.log(chalk.dim('Use --full to see the entire file'));
    return;
  }
  
  // Apply variable substitutions if provided
  const vars = {};
  if (options.var) {
    const varList = Array.isArray(options.var) ? options.var : [options.var];
    varList.forEach(v => {
      const [key, ...valueParts] = v.split('=');
      vars[key] = valueParts.join('=');
    });
  }
  
  // Simple variable replacement ({{VAR}} style)
  Object.keys(vars).forEach(key => {
    const pattern = new RegExp(`\\{\\{${key}\\}\\}`, 'gi');
    promptText = promptText.replace(pattern, vars[key]);
  });
  
  // Highlight unfilled variables
  promptText = promptText.replace(/\{\{([^}]+)\}\}/g, chalk.yellow('{{$1}}'));
  
  console.log(promptText);
  
  // Show unfilled variables
  const unfilled = promptText.match(/\{\{([^}]+)\}\}/g);
  if (unfilled && !options.quiet) {
    console.log(chalk.dim('\n---'));
    console.log(chalk.dim('Unfilled variables:'));
    [...new Set(unfilled)].forEach(v => {
      console.log(chalk.yellow(`  ${v}`));
    });
    console.log(chalk.dim('\nUse --var KEY=value to fill variables'));
  }
}

// Search command
async function searchPrompts(query) {
  const prompts = await findPrompts();
  const queryLower = query.toLowerCase();
  
  const matches = prompts.filter(p => {
    const searchable = [
      p.id,
      p.category,
      ...(p.tags || []),
      p.description || ''
    ].join(' ').toLowerCase();
    
    return searchable.includes(queryLower);
  });
  
  if (matches.length === 0) {
    console.log(chalk.yellow(`No prompts matching: ${query}`));
    return;
  }
  
  console.log(chalk.bold(`\nPrompts matching "${query}":\n`));
  matches.forEach(p => {
    console.log(`  ${chalk.green(p.id)} (${chalk.dim(p.category)})`);
    if (p.tags) {
      console.log(`    tags: ${p.tags.join(', ')}`);
    }
  });
}

// Info command
async function showInfo(id) {
  const prompts = await findPrompts();
  const prompt = prompts.find(p => p.id === id);
  
  if (!prompt) {
    console.log(chalk.red(`Prompt not found: ${id}`));
    process.exit(1);
  }
  
  const content = fs.readFileSync(prompt.path, 'utf-8');
  const { frontmatter, body } = parseFrontmatter(content);
  
  console.log(chalk.bold(`\n${prompt.id}\n`));
  console.log(`Category: ${chalk.blue(prompt.category)}`);
  console.log(`Version: ${frontmatter.version || 'unknown'}`);
  console.log(`Autonomy: ${frontmatter.autonomy || 'not specified'}`);
  
  if (frontmatter.tags) {
    console.log(`Tags: ${frontmatter.tags.join(', ')}`);
  }
  
  if (frontmatter.requires_context) {
    console.log(chalk.bold('\nRequired Variables:'));
    frontmatter.requires_context.forEach(v => {
      console.log(`  - ${chalk.yellow(v)}`);
    });
  }
  
  if (frontmatter.optional_context) {
    console.log(chalk.bold('\nOptional Variables:'));
    frontmatter.optional_context.forEach(v => {
      console.log(`  - ${chalk.dim(v)}`);
    });
  }
  
  console.log(`\nFile: ${chalk.dim(prompt.path)}`);
}

// Set up CLI
program
  .name('prompt-lib')
  .description('CLI for the prompt library')
  .version('1.0.0');

program
  .command('list')
  .description('List all available prompts')
  .option('-c, --category <category>', 'Filter by category')
  .action(listPrompts);

program
  .command('get <id>')
  .description('Get a prompt by ID')
  .option('-f, --full', 'Output full markdown file')
  .option('-m, --meta', 'Output only metadata')
  .option('-v, --var <var...>', 'Set variable (KEY=value)')
  .option('-q, --quiet', 'Suppress helper messages')
  .action(getPrompt);

program
  .command('search <query>')
  .description('Search prompts by keyword')
  .action(searchPrompts);

program
  .command('info <id>')
  .description('Show detailed info about a prompt')
  .action(showInfo);

program.parse();
