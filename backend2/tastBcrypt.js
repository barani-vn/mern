import bcrypt from 'bcryptjs';

const password = 'rahul123';
const hashedPassword = await bcrypt.hash(password, 12);
// console.log('Password:', password);
// console.log('Hashed Password:', hashedPassword);

const isMatch = await bcrypt.compare(password, hashedPassword);
console.log('Password Match:', isMatch);