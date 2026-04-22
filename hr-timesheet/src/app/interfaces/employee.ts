import { inject, Injectable, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { Observable, of } from 'rxjs';
// AngularFire Firestore APIs (avoid mixing with raw Web SDK)
import { Firestore, collection, addDoc, query, where, collectionData, doc, setDoc, deleteDoc } from '@angular/fire/firestore';

/**
 * Service for handling all Employee data interactions with Cloud Firestore.
 */
@Injectable({
  providedIn: 'root', // Makes the service available everywhere
})
export class EmployeeService {
  private envInjector: EnvironmentInjector = inject(EnvironmentInjector);
  private firestore: Firestore = inject(Firestore);

  constructor() {}

  /**
   * Saves employee work hours to the 'employee-hours' collection.
   * Uses addDoc() which automatically assigns a unique ID.
   * @param employee The Employee object to save.
   * @returns A Promise resolving when the save operation is complete.
   */
  saveEmployeeHours(employee: Employee): Promise<any> {
    return runInInjectionContext(this.envInjector, () => {
      const colRef = collection(this.firestore, 'employee-hours');
      return addDoc(colRef, employee);
    });
  }

  /**
   * Retrieves employee hours by department.
   * @param departmentId The department ID to filter by.
   * @returns Observable of Employee array.
   */
  getEmployeeHoursByDepartment(departmentId: string): Observable<Employee[]> {
    if (!departmentId) {
      return of([] as Employee[]);
    }
    const colRef = collection(this.firestore, 'employee-hours');
    const q = query(colRef, where('departmentId', '==', departmentId));
    return collectionData(q, { idField: 'id' }) as Observable<Employee[]>;
  }

  /**
   * Updates an existing employee document in Firestore.
   * @param employee The Employee object, which MUST contain the Firestore 'id'.
   * @returns A Promise that resolves when the update is complete.
   */
  async updateEmployeeHours(employee: Employee): Promise<void> {
    if (!employee.id) {
      throw new Error('Employee must have an ID to update');
    }
    return runInInjectionContext(this.envInjector, async () => {
      const employeeDocRef = doc(this.firestore, 'employee-hours', employee.id!);
      return await setDoc(employeeDocRef, employee);
    });
  }

  /**
   * Deletes an employee document from Firestore.
   * @param employee The Employee object, which MUST contain the Firestore 'id'.
   * @returns A Promise that resolves when the delete is complete.
   */
  async deleteEmployeeHours(employee: Employee): Promise<void> {
    if (!employee.id) {
      throw new Error('Employee must have an ID to delete');
    }
    return runInInjectionContext(this.envInjector, async () => {
      const docRef = doc(this.firestore, 'employee-hours', employee.id!);
      return deleteDoc(docRef);
    });
  }
}

export interface Employee {
  id?: string; // Optional because new employees don't have IDs yet
  departmentId?: string; // must be defined when saving
  name: string;
  payRate: number;
  monday: number;
  tuesday: number;
  wednesday: number;
  thursday: number;
  friday: number;
  saturday: number;
  sunday: number;
  [key: string]: string | number | undefined;
}
