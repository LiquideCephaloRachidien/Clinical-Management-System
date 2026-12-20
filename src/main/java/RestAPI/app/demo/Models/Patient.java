package RestAPI.app.demo.Models;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;

import jakarta.persistence.*;

@Entity
@JsonPropertyOrder({
    "id", "firstName", "lastName", "dateOfBirth", "age", "gender", "phone", "email",
    "chiefComplaint", "symptomDetails", "bodyArea", "symptomOnset", "symptomDuration",
    "painLevel", "symptomTrend", "associatedSymptoms", "aggravatingFactors", "relievingFactors",
    "allergies", "currentMedications", "previousMedId", "chronicConditions", "pastSurgeries",
    "hadSimilarProblemBefore", "smokingStatus", "alcoholUse", "pregnancyStatus",
    "redFlagSymptoms", "additionalNotes", "diagnosedIllness", "prescribedMedId"
})
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column
    private String firstName;

    @Column
    private String lastName;

    @Column
    private String dateOfBirth;

    @Column
    private int age;

    @Column
    private String gender;

    @Column
    private String phone;

    @Column
    private String email;

    @Column(length = 1000)
    private String chiefComplaint;

    @Column(length = 2000)
    private String symptomDetails;

    @Column
    private String bodyArea;

    @Column
    private String symptomOnset;

    @Column
    private String symptomDuration;

    @Column
    private Integer painLevel;

    @Column
    private String symptomTrend;

    @Column(length = 1000)
    private String associatedSymptoms;

    @Column(length = 1000)
    private String aggravatingFactors;

    @Column(length = 1000)
    private String relievingFactors;

    @Column(length = 1000)
    private String allergies;

    @Column(length = 1000)
    private String currentMedications;

    @Column
    private String previousMedId; //previously taken medication by the patient

    @Column(length = 1000)
    private String chronicConditions;

    @Column(length = 1000)
    private String pastSurgeries;

    @Column
    private String hadSimilarProblemBefore;

    @Column
    private String smokingStatus;

    @Column
    private String alcoholUse;

    @Column
    private String pregnancyStatus;

    @Column(length = 1000)
    private String redFlagSymptoms;

    @Column(length = 2000)
    private String additionalNotes;

    @Column
    private String diagnosedIllness;

    @Column
    private String prescribedMedId; //prescribed medication by the doctor

    //i plan on linking previousMedId and prescribedMedId to the open FDA's list of drugs

    public long getId(){
        return id;
    }

    public void setId(long id){
        this.id = id;
    }

    public String getFirstName(){
        return firstName;
    }

    public void setFirstName(String firstName){
        this.firstName = firstName;
    }

    public String getLastName(){
        return lastName;
    }

    public void setLastName(String lastName){
        this.lastName = lastName;
    }

    public String getDateOfBirth(){
        return dateOfBirth;
    }

    public void setDateOfBirth(String dateOfBirth){
        this.dateOfBirth = dateOfBirth;
    }

    public int getAge(){
        return age;
    }

    public void setAge(int age){
        this.age = age;
    }

    public String getGender(){
        return gender;
    }

    public void setGender(String gender){
        this.gender = gender;
    }

    public String getPhone(){
        return phone;
    }

    public void setPhone(String phone){
        this.phone = phone;
    }

    public String getEmail(){
        return email;
    }

    public void setEmail(String email){
        this.email = email;
    }

    public String getChiefComplaint(){
        return chiefComplaint;
    }

    public void setChiefComplaint(String chiefComplaint){
        this.chiefComplaint = chiefComplaint;
    }

    public String getSymptomDetails(){
        return symptomDetails;
    }

    public void setSymptomDetails(String symptomDetails){
        this.symptomDetails = symptomDetails;
    }

    public String getBodyArea(){
        return bodyArea;
    }

    public void setBodyArea(String bodyArea){
        this.bodyArea = bodyArea;
    }

    public String getSymptomOnset(){
        return symptomOnset;
    }

    public void setSymptomOnset(String symptomOnset){
        this.symptomOnset = symptomOnset;
    }

    public String getSymptomDuration(){
        return symptomDuration;
    }

    public void setSymptomDuration(String symptomDuration){
        this.symptomDuration = symptomDuration;
    }

    public Integer getPainLevel(){
        return painLevel;
    }

    public void setPainLevel(Integer painLevel){
        this.painLevel = painLevel;
    }

    public String getSymptomTrend(){
        return symptomTrend;
    }

    public void setSymptomTrend(String symptomTrend){
        this.symptomTrend = symptomTrend;
    }

    public String getAssociatedSymptoms(){
        return associatedSymptoms;
    }

    public void setAssociatedSymptoms(String associatedSymptoms){
        this.associatedSymptoms = associatedSymptoms;
    }

    public String getAggravatingFactors(){
        return aggravatingFactors;
    }

    public void setAggravatingFactors(String aggravatingFactors){
        this.aggravatingFactors = aggravatingFactors;
    }

    public String getRelievingFactors(){
        return relievingFactors;
    }

    public void setRelievingFactors(String relievingFactors){
        this.relievingFactors = relievingFactors;
    }

    public String getAllergies(){
        return allergies;
    }

    public void setAllergies(String allergies){
        this.allergies = allergies;
    }

    public String getCurrentMedications(){
        return currentMedications;
    }

    public void setCurrentMedications(String currentMedications){
        this.currentMedications = currentMedications;
    }

    public String getPreviousMedId(){
        return previousMedId;
    }

    public void setPreviousMedId(String previousMedId){
        this.previousMedId = previousMedId;
    }

    public String getChronicConditions(){
        return chronicConditions;
    }

    public void setChronicConditions(String chronicConditions){
        this.chronicConditions = chronicConditions;
    }

    public String getPastSurgeries(){
        return pastSurgeries;
    }

    public void setPastSurgeries(String pastSurgeries){
        this.pastSurgeries = pastSurgeries;
    }

    public String getHadSimilarProblemBefore(){
        return hadSimilarProblemBefore;
    }

    public void setHadSimilarProblemBefore(String hadSimilarProblemBefore){
        this.hadSimilarProblemBefore = hadSimilarProblemBefore;
    }

    public String getSmokingStatus(){
        return smokingStatus;
    }

    public void setSmokingStatus(String smokingStatus){
        this.smokingStatus = smokingStatus;
    }

    public String getAlcoholUse(){
        return alcoholUse;
    }

    public void setAlcoholUse(String alcoholUse){
        this.alcoholUse = alcoholUse;
    }

    public String getPregnancyStatus(){
        return pregnancyStatus;
    }

    public void setPregnancyStatus(String pregnancyStatus){
        this.pregnancyStatus = pregnancyStatus;
    }

    public String getRedFlagSymptoms(){
        return redFlagSymptoms;
    }

    public void setRedFlagSymptoms(String redFlagSymptoms){
        this.redFlagSymptoms = redFlagSymptoms;
    }

    public String getAdditionalNotes(){
        return additionalNotes;
    }

    public void setAdditionalNotes(String additionalNotes){
        this.additionalNotes = additionalNotes;
    }

    public String getDiagnosedIllness(){
        return diagnosedIllness;
    }

    public void setDiagnosedIllness(String diagnosedIllness){
        this.diagnosedIllness = diagnosedIllness;
    }

    public String getPrescribedMedId(){
        return prescribedMedId;
    }

    public void setPrescribedMedId(String prescribedMedId){
        this.prescribedMedId = prescribedMedId;
    }
}
