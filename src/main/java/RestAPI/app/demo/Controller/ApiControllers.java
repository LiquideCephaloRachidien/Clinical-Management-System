//springboot server: listens to requests from the client through api.js, and answers

package RestAPI.app.demo.Controller;

import java.util.List;
import RestAPI.app.demo.Models.Patient;
import RestAPI.app.demo.Repo.PatientRepo;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class ApiControllers {

    @Autowired
    private PatientRepo patientRepo;
    
    //get patient
    @GetMapping(value = "/patients")
    public List<Patient> getPatient(){
        return patientRepo.findAll();
    }

    //save patient
    @PostMapping(value = "/save")
    public ResponseEntity<String> savePatient(@RequestBody Patient patient){
        String validationError = prepareAboutYou(patient);
        if (validationError != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(validationError);
        }

        patientRepo.save(patient);
        return ResponseEntity.ok("Patient logged");
    }


    //update patient
    @PutMapping(value = "/update/{id}")
    public ResponseEntity<String> updatePatient(@PathVariable long id, @RequestBody Patient patient){
        String validationError = prepareAboutYou(patient);
        if (validationError != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(validationError);
        }

        Patient updatedPatient = patientRepo.findById(id).get();
        copyIntakeFields(updatedPatient, patient);
        patientRepo.save(updatedPatient);
        return ResponseEntity.ok("Patient updated");
    }

   
    //delete patient
    @DeleteMapping (value = "/delete/{id}")
    public String deletePatient (@PathVariable long id){
        Patient deletePatient = patientRepo.findById(id).get();
        patientRepo.delete(deletePatient);
        return "user with id " + id + " deleted";
    }

    private String prepareAboutYou(Patient patient) {
        PatientIntakeValidator.normalizeAboutYou(patient);
        return PatientIntakeValidator.validateAboutYou(patient);
    }

    private void copyIntakeFields(Patient target, Patient source){
        target.setFirstName(source.getFirstName());
        target.setLastName(source.getLastName());
        target.setDateOfBirth(source.getDateOfBirth());
        target.setAge(source.getAge());
        target.setGender(source.getGender());
        target.setPhone(source.getPhone());
        target.setEmail(source.getEmail());
        target.setChiefComplaint(source.getChiefComplaint());
        target.setSymptomDetails(source.getSymptomDetails());
        target.setBodyArea(source.getBodyArea());
        target.setSymptomOnset(source.getSymptomOnset());
        target.setSymptomDuration(source.getSymptomDuration());
        target.setPainLevel(source.getPainLevel());
        target.setSymptomTrend(source.getSymptomTrend());
        target.setAssociatedSymptoms(source.getAssociatedSymptoms());
        target.setAggravatingFactors(source.getAggravatingFactors());
        target.setRelievingFactors(source.getRelievingFactors());
        target.setAllergies(source.getAllergies());
        target.setCurrentMedications(source.getCurrentMedications());
        target.setPreviousMedId(source.getPreviousMedId());
        target.setChronicConditions(source.getChronicConditions());
        target.setPastSurgeries(source.getPastSurgeries());
        target.setHadSimilarProblemBefore(source.getHadSimilarProblemBefore());
        target.setSmokingStatus(source.getSmokingStatus());
        target.setAlcoholUse(source.getAlcoholUse());
        target.setPregnancyStatus(source.getPregnancyStatus());
        target.setRedFlagSymptoms(source.getRedFlagSymptoms());
        target.setAdditionalNotes(source.getAdditionalNotes());
        target.setDiagnosedIllness(source.getDiagnosedIllness());
        target.setPrescribedMedId(source.getPrescribedMedId());
    }

}
