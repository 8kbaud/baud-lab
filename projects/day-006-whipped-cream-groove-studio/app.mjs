export function createGrooveState(){
let count=0;
const tracks=["Whipped Cream", "A Taste of Honey", "Green Peppers", "Lemon Tree"];
return{
bpm: 124,
trackIndex: 0,
sweetnessLevel: 5,
nextBeat(){
this.trackIndex=(this.trackIndex+1)%tracks.length;
return{track: tracks[this.trackIndex], bpm: this.bpm};
},
incrementSweetness(){
this.sweetnessLevel=Math.min(10, this.sweetnessLevel+1);
return 'Sweetness level increased to ' + this.sweetnessLevel + '/10';
}
};
}