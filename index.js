import cowsay from 'cowsay';

console.log(cowsay.say({
    text : `Hi! I'm ${process.env.NAME} from ${process.env.CAMPUS}.`,
    e : "oO",
    T : "U "
}));