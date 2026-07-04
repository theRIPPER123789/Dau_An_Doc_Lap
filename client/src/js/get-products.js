import {db} from './firebase-config.js';
import { collection, query, orderBy, limit, getDocs, doc, getDoc, addDoc, updateDoc, where} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import {checkSession} from './check_session.js';

