#!/usr/bin/env bun
import { 
  intro, 
  outro, 
  text, 
  select, 
  confirm,
  spinner, 
  isCancel, 
  cancel,
  group 
} from '@clack/prompts';
import { setTimeout } from 'timers/promises';

// Utility to handle user cancellation
const handleCancel = (value: unknown) => {
  if (isCancel(value)) {
    cancel('Operation cancelled.');
    process.exit(0);
  }
};
async function main() {
  // Use Bun's color API for additional styling
  intro(`Create Bun + Clack App`);
  const projectDetails = await group(
    {
      projectName: () =>
        text({
          message: 'What is the project name?',
          placeholder: 'my-app',
          validate: (value) => {
            if (!value) return 'Project name is required!';
          },
        }),
      projectType: () =>
        select({
          message: 'What type of project is this?',
          initialValue: 'ts',
          options: [
            { value: 'ts', label: 'TypeScript', hint: 'recommended' },
            { value: 'js', label: 'JavaScript' },
            { value: 'rust', label: 'Rust', hint: 'Why not?' },
          ],
        }),
      installDependencies: () =>
        confirm({
          message: 'Install dependencies?',
          initialValue: true,
        }),
    },
    {
      onCancel: () => {
        cancel('Operation cancelled.');
        process.exit(0);
      },
    }
  );
  handleCancel(projectDetails.projectName);
  handleCancel(projectDetails.projectType);
  handleCancel(projectDetails.installDependencies);
  if (projectDetails.installDependencies) {
    const s = spinner();
    s.start('Installing dependencies...');
    await setTimeout(2000); // Simulate installation time
    s.stop('Dependencies installed!');
  }
  const confirmDetails = await confirm({
    message: `Confirm project setup?`,
    initialValue: true,
  });
  handleCancel(confirmDetails);
  if (confirmDetails) {
    outro('Your project has been created!');
  } else {
    outro('Aborted. No changes were made.');
  }
}
main().catch(console.error);
