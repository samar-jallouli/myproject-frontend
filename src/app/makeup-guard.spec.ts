import { TestBed } from '@angular/core/testing';
import { CanActivateFn, Router } from '@angular/router';
import { makeupGuard } from './makeup-guard';
import { Auth } from './services/auth';
import { inject } from '@angular/core';

export const produitGuard: CanActivateFn = (route, state) => {
const authService = inject(Auth);
const router = inject(Router);
if (authService.isAdmin())
return true;
else {
router.navigate(['app-forbidden']);
return false;
}
};

