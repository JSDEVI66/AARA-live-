/* Aara Live: start screen. Loaded last, so every picture (friends, Number Town folks) is ready.
   First visit: welcome, then 4 short steps. After that: straight to the shows. */
'use strict';
paintSetup();
if(S.g&&S.consent)goHome();else show('welcome');
