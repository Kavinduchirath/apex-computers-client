import { createClient } from "@supabase/supabase-js";
import toast from "react-hot-toast";

// old credentials
// const key ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlpc3lmcXBzcmh5eXhoYW5xa2tsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0NDE4MjUsImV4cCI6MjA5NzAxNzgyNX0.sagKhV72cFOwxElLB56dehDDFfUQXGxGvGIqlxyOia0";
// const url = "https://iisyfqpsrhyyxhanqkkl.supabase.co";

const key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50cm1uYXFiY2VveWN6c2Rjc210Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ5OTk3MDYsImV4cCI6MjExMDU3NTcwNn0.xztDkGg_FXCqPr8hctatbaZaR-8g3XlwZs9k9WObwWc"
const url = "https://ntrmnaqbceoyczsdcsmt.supabase.co";


const supabase = createClient(url, key);

export default function uploadMedia(file) {
	return new Promise((resolve, reject) => {
		if (file == null) {
			reject("No file selected");
		} else {

            const timestamp = new Date().getTime()

            const fileName = timestamp + "_" + file.name;

			supabase.storage
				.from("images") //images is the name of the bucket in supabase storage
				.upload(fileName, file)
				.then(() => {

					const publicUrl = supabase.storage
						.from("images")
						.getPublicUrl(fileName).data.publicUrl;

                    resolve(publicUrl);

				})
				.catch((err) => {
					reject(err);
					toast.error("Upload failed");
				});
		}
	});
}
