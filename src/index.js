import os from 'node:os';

const greeting = 'Привіт, клієнт-серверний світ!';
console.log(greeting);
console.log(`Платформа: ${os.platform()}, Node.js ${process.version}`);
