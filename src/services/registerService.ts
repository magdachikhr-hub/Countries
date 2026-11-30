import { type UserFormValues } from "../schema/userSchema";
import { supabase } from "../components/lib/supabaseClient";

const FILE_TYPE = "webp";

export async function registerService(userData: UserFormValues) {
  const { data, error } = await supabase.auth.signUp({
    email: userData.email,
    password: userData.password,
    options: {
      data: {
        name: userData.name,
        gender: userData.gender,
      },
    },
  });

  if (error) throw error;

  //   if (!userData.name) return;
  //   const name = userData.name.split(" ").shift()?.toLowerCase();

  console.log(userData);
  console.log(data, error);

  console.log(data.user);
  console.log(data.user?.id);

  const file_name = `${data.user?.id}/avatar.${FILE_TYPE}`;

  const url = await uploadAvatar(file_name, userData.avatar[0]);
}

export async function uploadAvatar(file_name: string, image: File) {
  const { data, error } = await supabase.storage
    .from("avatars")
    .upload(file_name, image, { upsert: true });

  if (error) {
    console.log(error.message);
    throw error;
  }

  const { data: urlData } = supabase.storage
    .from("avatars")
    .getPublicUrl(data.path);
  console.log(urlData.publicUrl);
  return urlData.publicUrl;
}
