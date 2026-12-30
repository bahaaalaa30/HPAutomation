import path from 'node:path';
import { test, expect, config } from '../../../fixtures/baseTest';
import { VisitBookingPage } from '../../../pages/VisitBookingPage';
import { PractitionerPage } from '../../../pages/PractitionerPage';
import { PatientBMS } from '../../../utils/patientBms';
import { getRandomPatientId } from '../../../utils/csvDataReader';

test('WorkFlow1', async ({ page, loginPage }) => {
  // Step 1: Create an eligible patient and capture the patient details.
  PatientBMS.clearCapturedPatient();

  await page.goto(config.payerUrl, { waitUntil: 'commit' });
  await page.waitForURL(/login/, { timeout: 30000 });
  await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  await loginPage.login(config.cmoB6, config.cmoPassword);
  await loginPage.selectFDRole();
  await loginPage.continueRole();
  await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });

  await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });

  const visitBooking = new VisitBookingPage(page);
  await visitBooking.selectPayerFacility();
  await visitBooking.selectPayerClinic();
  await visitBooking.selectPayerDoctor();
  await visitBooking.bookNextAvailableTimeSlot();

  const patientId = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
  PatientBMS.setPatientId(patientId);

  await visitBooking.EligibilityCheck(patientId);
  await visitBooking.selectVisitType2();
  await visitBooking.sendRequestAndWaitForResponse();
  PatientBMS.markEligibilityCompleted();

  const patient = PatientBMS.getCapturedPatient();
  console.log(
    `✅ Workflow eligible patient: ${patient.patientName} | ${patient.patientId} | BMS: ${patient.bms}`
  );

  // Step 2: Log in as the practitioner and submit multi-orders predetermination
  // for the exact patient captured by the Eligibility step above.
  await page.goto(config.payerUrl, { waitUntil: 'commit' });
  await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  await loginPage.login(config.AlArabDoctorUserName, config.AlArabDoctorPassword);

  const practitioner = new PractitionerPage(page);
  await practitioner.selectPatient(patient.patientName, patient.patientId);
  await practitioner.selectPhysicianOrderFormUHI();

  // Diagnoses: Acute headache, Acute ST elevation myocardial infarction, and Gastroparesis.
  await practitioner.selectAcuteHeadacheDiagnosis();
  await practitioner.completeAcuteHeadacheDiagnosisDetails();
  await practitioner.recordAcuteHeadacheDiagnosis();

  await practitioner.selectAcuteSTElevationMyocardialInfarctionDiagnosis();
  await practitioner.completeAcuteSTElevationMyocardialInfarctionDiagnosisDetails();
  await practitioner.recordAcuteSTElevationMyocardialInfarctionDiagnosis();

  await practitioner.selectGastroparesisDiagnosis();
  await practitioner.completeGastroparesisDiagnosisDetails();
  await practitioner.recordGastroparesisDiagnosis();

  // Lab orders: CBC, Serum Albumin, and Serum Creatinine.
  await practitioner.selectCBCLabOrder();
  await practitioner.selectSerumAlbuminLabOrder();
  await practitioner.selectSerumCreatinineLabOrder();

  // Radiology orders: CT of larynx, Chest x-ray (one view), and CT of kidney.
  await practitioner.selectCTOfLarynxRadiologyOrder();
  await practitioner.selectChestXrayOneViewRadiologyOrder();
  await practitioner.selectCTOfKidneyRadiologyOrder();

  // Prescription orders: CLOPAM 2mg, PARACETAMOL 500mg, and CLOPRAM 10mg.
  await practitioner.selectCLOPAM2mgPrescriptionOrder();
  await practitioner.selectParacetamol500mgPrescriptionOrder();
  await practitioner.selectCLOPRAM10mgPrescriptionOrder();

  await practitioner.submitPredeterminationOrdersToPayer();

  console.log(
    `✅ WorkFlow1 completed for eligible patient: ${patient.patientName} | ${patient.patientId}`
  );
});
