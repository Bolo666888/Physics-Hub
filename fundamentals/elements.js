'use strict';

// The reference table is available even before a lesson loads its figures.
const PhysicsElements=(()=>{
  const end=[0,2,10,18,36,54,86,118];
  const position=Z=>{
    const period=end.findIndex(z=>Z<=z),inside=Z-end[period-1],len=end[period]-end[period-1],extra=len===32;
    const row=extra&&inside>=3&&inside<=17?period+2:period;
    const col=row!==period?inside:inside<=2&&Z!==2?inside:18+inside-len;
    const block=row!==period?'f':Z===2||col<=2?'s':col<=12?'d':'p';
    return {Z,period,row,col,block,noble:col===18&&row===period,alkali:col===1&&Z>1};
  };
  return {ends:end,position};
})();
