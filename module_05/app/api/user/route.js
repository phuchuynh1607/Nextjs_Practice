import { headers , cookies} from "next/headers"

export async function GET(request) {
    const reqHeaders = await headers()
    // const username = request.cookies.get("username")

    // console.log(username)
    const cookieStore = await cookies();

    cookieStore.set("theme" , "dark")
    // const reqHeaders = new Headers(request.headers)

    const theme = cookieStore.get("theme")

    console.log(theme)

    console.log(reqHeaders.get("user-agent"))
    return new Response("<h1>Hello World </h1>" , {
        headers:{
            "content-type":"text/html",
            // "set-cookie":"username=suraj"
        }
    })

}