export const validateLogo = (
  data:any
) => {

  if(!data.schoolName){
    return "School Name Required";
  }

  if(!data.location){
    return "Location Required";
  }

  return null;
};