import ImageKit from '@imagekit/nodejs/index.js';
import dotenv from 'dotenv';

dotenv.config();

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});
export default imagekit;