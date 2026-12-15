// Bundle-ul complet al paginii Exploatare: un singur script clasic (IIFE), ca pagina sa mearga
// si din file://. Ordinea importurilor este ordinea de evaluare a modulelor: registrul si
// manualele, modul, shell-ul, domeniul/starea, versiunile, apoi nucleul care le compune.
import '../compat/registry.js';
import '../compat/exploatare.js';
import '../compat/shell.js';
import '../compat/domain.js';
import '../compat/versions.js';
import '../compat/core.js';
