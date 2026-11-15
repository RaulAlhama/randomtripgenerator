// The English dictionary: Spanish source string -> English. Split by area of
// the interface only to keep the files readable; the keys share one namespace.
import explore from './explore.js';
import shell from './shell.js';
import legal from './legal.js';
import api from './api.js';

export default { ...explore, ...shell, ...legal, ...api };
