const nameInput = document.getElementById("nameInput");
const jobInput = document.getElementById("jobInput");
const bioInput = document.getElementById("bioInput");

const profileName = document.getElementById("profileName");
const profileJob = document.getElementById("profileJob");
const profileBio = document.getElementById("profileBio");

const imageInput = document.getElementById("imageInput");
const profileImage = document.getElementById("profileImage");

const defaultAvatar = document.getElementById("defaultAvatar");
function updateProfile(){
  profileName.textContent = nameInput.value;
  profileJob.textContent = jobInput.value;
  profileBio.textContent = bioInput.value;
}

nameInput.addEventListener("input",updateProfile);
jobInput.addEventListener("input",updateProfile);
bioInput.addEventListener("input",updateProfile);

const resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click",function(){
  nameInput.value = "";
  jobInput.value = "";
  bioInput.value = "";
  imageInput.value = "";
  profileImage.src = "";
  profileImage.style.display = "none";
  defaultAvatar.style.display="flex";


  updateProfile();
});

const saveBtn = document.getElementById("saveBtn");
saveBtn.addEventListener("click",function(){

  const profile = {
    name:nameInput.value,
    job:jobInput.value,
    bio:bioInput.value,
    image:imageInput.value
  };
  localStorage.setItem(
    "profile",
    JSON.stringify(profile)
  );
  alert("profile saved!");

});
imageInput.addEventListener("change",function(){
  const file = imageInput.files[0];
  if(file){
    profileImage.src = URL.createObjectURL(file);
    profileImage.style.display = 'block';
    defaultAvatar.style.display = "none";
  }
});
