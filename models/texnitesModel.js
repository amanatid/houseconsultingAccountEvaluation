//import { resetpassword } from "../controllers/texnitesAuthController.js";
import supabase from "../database/db.js";
const tablename= "texnitestest1_duplicate";

export const getAllTexnites = async () => {
  const { data, error } = await supabase
    .from(tablename)
    .select("*");

  if (error) throw error;
 
  return data;
};

export const searchTexnites = async (speciality,  region, prefecture, city) => {
 

  const { data, error } =await supabase
    .from("texnitestest1_duplicate")
    .select("*")
    .eq("Eidikotites", speciality)
    .eq("Perifereia", region)
    .eq("Nomos", prefecture)
    .eq("Poli", city);
  
 

  if (error) throw error;
  return data;

};

export const searchTexnitesCity = async (speciality,  city ) => {
 
  let query =await supabase
    .from(tablename)
    .select("*")
    .eq("Eidikotites", speciality)
    .eq("Poli", city).order("id", { ascending: true });;
    
  //console.log(query);
  const { data, error } = await query;
 
  if (error) throw error;

  return data;
};



export const copydatalink  = async  (speciality,  region, prefecture, city) => {

  
  const { data, error } = await supabase
    .from('texnitestest')
    .select('*')
    .eq('Eidikotites', speciality)
    .eq('Perifereia', region)
    .eq('Nomos', prefecture)
    .eq('Poli', city);

    
  if (error) throw error;

  return data;
  
};


export const copydatalinkcity  = async  (speciality, city) => {

  
  const { data, error } = await supabase
    .from('texnitestest')
    .select('*')
    .eq('Eidikotites', speciality)
    .eq('Poli', city);

    
  if (error) throw error;

  return data;
  
};

export const createTechnician = async (technicianData) => {
  const { data, error } = await supabase
    .from(tablename)
    .insert([technicianData]);

  if (error) throw error;

  return data;
};

export const TechnicianWithAccount = async (rows, rowstexnitesall) => {

  // 1. Insert into parent table and RETURN inserted rows
  const { data, error: error1 } = await supabase
    .from("texnitesall")
    .insert(rowstexnitesall)
    .select();

  if (error1) {
    console.error("Error inserting into texnitesall:", error1);
    throw error1;
  }

  // Get the generated parent id
  const parentId = data[0].id;

  // 2. Add parentId to every child row
  const rowsWithFK = rows.map(row => ({
    ...row,
    technician_id: parentId
  }));

  // 3. Insert child rows
  const { error: error2 } = await supabase
    .from("texnitestest1_duplicate")
    .insert(rowsWithFK);

  if (error2) {
    console.error("Error inserting into duplicate table:", error2);
    throw error2;
  }

};

export const TechnicianWithOutAccount = async (rows, rowstexnitesall) => {
 

  // 1. Insert into parent table and RETURN inserted rows
  const { data, error: error1 } = await supabase
    .from("texnitesall")
    .insert(rowstexnitesall)
    .select();

  if (error1) {
    console.error("Error inserting into texnitesall:", error1);
    throw error1;
  }

  // Get the generated parent id
  const parentId = data[0].id;

  // 2. Add parentId to every child row
  const rowsWithFK = rows.map(row => ({
    ...row,
    technician_id: parentId
  }));

  // 3. Insert child rows
  const { error: error2 } = await supabase
    .from("texnitestest1_duplicate")
    .insert(rowsWithFK);

  if (error2) {
    console.error("Error inserting into duplicate table:", error2);
    throw error2;
  }

};

export const createAccountTechnician = async (username, hashedPassword,phone) =>{
  

  const { data, error } = await supabase
      .from("texnitesUsers")
      .insert([
        {
          username: username,
          password: hashedPassword,
          role:"user",
          phone:phone
        },
      ])
      .select();

     if (error) {
      throw error;
    } 

    // ✅ get the generated user id
    const userId = data[0].id;

   const { error: error2 } = await supabase
      .from("texnitesall")
      .insert([
        {
          user_id: userId,   // ✅ foreign key
          Onoma: username,
          Phone: phone
        }
      ]);

    if (error2) throw error2;

  return data ;

 
};



export const checkExistingTechnician = async (username) =>{

  const { data: existingUser, error: checkError } = await supabase
      .from("texnitesUsers")
      .select("id") // only select what you need
      .eq("username", username)
      .maybeSingle(); // returns null if not found

    if (checkError) throw checkError;

    return existingUser;  

};



export const findUserByUsername = async (username) => {
  const { data, error } = await supabase
    .from("texnitesUsers")
    .select("*")
    .eq("username", username)
    .maybeSingle(); // returns null if not found
  
   
  if (error) {
    throw error;
  }

  if (!data) {
    return null; // user does NOT exist
  }

  return data; // user exists
};




export const createTechnicianWithAccount = async (technicianData) => {
  const { data, error } = await supabase
    .from(tablename)
    .insert([technicianData]);
console.log(error);
  if (error) throw error;
  
  return data;
};


export const getMyTechnicianDataWithAccount = async (userId) => {
     
    const { data, error } = await supabase
      .from(tablename)
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;
      //console.log(data);
     
      //console.log(data[0]);
      return data;
  
};


export const updateMyTechnicianSpecificDataWithAccount = async (userId, id,updatedFields) => {

    const { error: updateError } = await supabase
      .from(tablename)
      .update(updatedFields)
      .eq("id", id)
      .eq("user_id", userId);

      return updateError;
  
};

export const getMyTechnicianSpecificDataWithAccount =async (userId, id) => {



    const { data ,  error} = await supabase
      .from(tablename)
      .select("*")
      .eq("id", id)
      .eq("user_id", userId);

    if (error) throw error;

    return data;  

};




export const updatemycard = async (userId, id,updatedFields) => {

    const { error: updateError } = await supabase
      .from(tablename)
      .update(updatedFields)
      .eq("id", id)
      .eq("user_id", userId);
      
      console.log(updateError);

      return updateError;
  
};

export  const   deletecard = async (userId,id) => {
  
   const { error } = await supabase
    .from(tablename)
    .delete()
    .eq("id", id)
    .eq("user_id", userId);


  return error;

};



export const profilemodelcurrentpassword = async(userId)=>{
 
      console.log(userId) ;
      const {data:user ,error:error} = await supabase
      .from("texnitesUsers")
      .select("*")
      .eq("id",userId);
       
      console.log(user) ;
      if (error) throw error; 
     
      return user;

};

export const profilemodelchangepassword = async(hashed,userId) =>{

      const{ error} = await supabase
          .from("texnitesUsers")
          .update({password:hashed})
          .eq("id",userId);

      if (error) throw error; 
};

export const profilemodeldeleteaccount = async(userId, role) =>{

    
   /* const {error }=  await supabase
    .from("texnitesUsers")
    .delete()
    .eq("id",userId);

     const {error:error1 }=  await supabase
    .from(tablename)
    .delete()
    .eq("user_id",userId);*/

    // Delete dependent records first
  if(  role === 'guest'){
    const { error: guestError } = await supabase
      .from("texnitesGuests")
      .delete()
      .eq("id", userId);
  
    
    if (guestError) {
      return guestError;
    }
  }   

    // Delete user
    const { error: userError } = await supabase
      .from("texnitesUsers")
      .delete()
      .eq("id", userId);
     
    return userError;
};

export const admingetallTechnicians = async (req, res) =>{

  try {
    const { data, error } = await supabase
      .from(tablename)
      .select(`
        *,
        texnitesUsers (
          id,
          username,
          password
        )
      `)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    return data;

  } catch (err) {
    res.status(500).send(err.message);
  }
};



export const admingetallUsers = async (req, res) =>{

  try {
    const { data, error } = await supabase
      .from("texnitesUsers")
      .select(`
        *,
        texnitesUsers (
          id,
          username
        )
      `)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    return data;

  } catch (err) {
    res.status(500).send(err.message);
  }
};


export const adminupdatemycard =  async (id,updatedFields) => {

    const { error: updateError } = await supabase
      .from(tablename)
      .update(updatedFields)
      .eq("id", id);
   
      
     // console.log(updateError);

      return updateError;
  
};



export const adminupdateusername = async (idtexnitesusers, username) => {
  try {
    const { error } = await supabase
      .from("texnitesUsers")
      .update({ username })
      .eq("id", idtexnitesusers);

    if (error) throw error;

    return true;

  } catch (err) {
    console.error(err.message);
    
    return false;
  }
};


export const adminupdatepassword = async (idtexnitesusers, password) => {
  try {
    const { error } = await supabase
      .from("texnitesUsers")
      .update({ password })
      .eq("id", idtexnitesusers);

    if (error) throw error;

    return true;

  } catch (err) {
    console.error(err.message);
    return false;
  }
};


export const adminCreateUser = async (username, password) => {
  try {
    const { data, error } = await supabase
      .from("texnitesUsers")
      .insert([
        {
          username: username,
          password: password
        }
      ])
      .select(); // returns inserted row

    if (error) throw error;

    return data;

  } catch (err) {
    console.error("Possible Server Error or dublicate email ",err.message);
    return null;
  }
};


export const admindeletecard = async(id) =>{
   
   const {error }= await supabase
  .from(tablename)
  .delete()
  .eq("id", id);
 
  return error;
};



export const tokenfinduserbyusername = async(identifier) =>{
    
const {data, error} = await supabase
.from("texnitesUsers")
.select("*" )
.eq("username",identifier);
 
  return data;
};


export const resettokenexpires = async(id, token, expires)=>{
 console.log(id,token,expires);
  await supabase
.from("texnitesUsers")
.update({
reset_token:token,
reset_expires:expires
})
.eq("id", id);

};




export const tokenfinduserbytoken = async(token) =>{
 
  //console.log('inside tokenfinduserbytoken');
 const { data, error } = await supabase
      .from("texnitesUsers")
      .select("*")
      .eq("reset_token", token)
      .single();

  //console.log(error);    
  return data;    
};



export const tokenpasswordtokenupdate = async(hashedPassword,id) =>{
 
  // 💾 Update password + clear token
    await supabase
      .from("texnitesUsers")
      .update({
        password: hashedPassword,
        reset_token: null,
        reset_expires: null
      })
      .eq("id", id);

};

export  const  pagination = async(from,to, sortOrder,sortBy)=>{
     console.log('querydata')
     console.log(from,to,sortOrder,sortBy);
  // Execute Query
    const { data: datapaginated,count:count, error } = await supabase
      .from(tablename)
      .select("*", { count: 'exact' }) // 'exact' is needed to get the total count for totalPages
      .order(sortBy, { ascending: sortOrder })
      .range(from, to);

  
      if (error) throw error;
      console.log(error);
      console.log(count);

      return {datapaginated, count};



}


export  const  existingreview = async(guest_id, technicianId) =>{
  console.log(guest_id,technicianId);
  const { data: existing,error } = await supabase
      .from("reviews")
      .select("id")
      .eq("guest_id", guest_id)
      .eq("technician_id", technicianId)
      .single();
  
  if (error) {
    // Specifically check if the error is just "No rows found"
    // This is common for a "check if exists" function
    if (error.code === 'PGRST116') {
     //  console.log("No existing review found.");
       return null; 
    }

    // If it's a real database error, log it and throw
    console.error("Supabase Error:", error.message);
    throw new Error(error.message);
  }   

  return existing;    

}




export  const insertreview = async(guestId, technicianId,
                                   reliability, consistency,
                                   quality, response, price,
                                   completed, days, comment,
                                   verified) =>{

   const { error } = await supabase
      .from("reviews")
      .insert({
        guest_id: guestId,
        technician_id: technicianId,
        reliability,
        consistency,
        quality,
        response,
        price,
        completed: completed === "true",
        days: parseInt(days) || null,
        comment,

        verified
      });

   if (error) throw error;   

}


export const getReviewsByTechnicianId  = async (technicianId) => {

  console.log('technicianid',technicianId);
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("technician_id", technicianId);
  //console.log(error);
  if (error) {
    console.error("Error fetching reviews:", error);
    throw error;
  }

  return data;
};

export const getTechnicianById = async (technicianId) => {
  const { data, error } = await supabase
    .from("texnitesall")
    .select("*")
    .eq("id", technicianId)
    .single();

  if (error) {
    console.error("Error fetching technician:", error);
    throw error;
  }

  return data;
};



export const infotechnicianById = async (technicianId) => {
  const { data, error } = await supabase
    .from(tablename)
    .select("*")
    .eq("technician_id", technicianId)
    .single();

  if (error) {
    console.error("Error fetching technician:", error);
    throw error;
  }

  return data;
};

export const updateTechnicianScore = async (technicianId, score) => {
  const { data, error } = await supabase
    .from("texnitesall")
    .update({ score })
    .eq("id", technicianId);

  if (error) {
    console.error("Error updating score:", error);
    throw error;
  }

  return data;
};