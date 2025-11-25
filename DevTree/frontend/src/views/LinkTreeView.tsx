import { useEffect, useState } from "react"
import { social } from "../data/social"
import DevTreeInput from "../components/DevTreeInput"
import { isValidUrl } from "../utils"
import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "../api/DevTreeApi"
import type { SocialNetwork, User } from "../types"

export default function LinkTreeView(){
    const [devTreeLinks, setDevTreeLinks] = useState(social)

    const queryClient = useQueryClient()
    const user : User = queryClient.getQueryData(['user'])!

    console.log(JSON.parse(user.links))

    const {mutate} = useMutation({
        mutationFn: updateProfile,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: () => {
            toast.success('Actualizado Correctamente')
        }
    })

    useEffect(()=> {
        //console.log(devTreeLinks)
        //console.log(JSON.parse(user.links))

        const updatedData = devTreeLinks.map(item => {
            //iterando, iremos colocando en updateeddata para despues setearlo en el 
            //state y se muestre en la interfaz

            const userlink = JSON.parse(user.links).find((link: SocialNetwork) => link.name === item.name)
            if(userlink){
                return {...item, url: userlink.url, enabled: userlink.enabled}
            }
            return item
        })
        setDevTreeLinks(updatedData)
    }, [])
    
    const handleUrlChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        //mapea cada elemento del estado actual
        // si el nombre del enlace coincide con el del input que genero el evento,
        // actualiza su propiedad ´url´ con el nuevo valor ingresado
        const updatedLinks = devTreeLinks.map(link => link.name === e.target.name ? {...link, url: e.target.value} : link)
        
        //console.log(updatedLinks)

        //actualiza el estado con la nueva lista de enlaces
        setDevTreeLinks(updatedLinks)

          queryClient.setQueryData(['user'], (prevData: User) =>{
              return {
                  ...prevData,
                  links: JSON.stringify(updatedLinks) //estos links son un arreglo
              }
        })
    }

    const links: SocialNetwork[] = JSON.parse(user.links)

    const handleEnableLink = (socialNetwork: string) => {
        //console.log(socialNetwork)
        //const updatedLinks = devTreeLinks.map(link => link.name === socialNetwork ? {...link, enabled: !link.enabled} : link)
        
        const updatedLinks = devTreeLinks.map(link => {
            if(link.name === socialNetwork){
                if(isValidUrl(link.url)){ 
                    return {...link, enabled: !link.enabled}
                }
                else{
                    toast.error('URL no válida')
                }
            }
            return link
        })
        
        //console.log(updatedLinks)
        setDevTreeLinks(updatedLinks)

        let updatedItems:SocialNetwork[] = []

        const selectedSocialNetwork = updatedLinks.find(link => link.name === socialNetwork)
        if(selectedSocialNetwork?.enabled){

            const id = links.filter(link => link.enabled).length +1

            if(links.some(link => link.name === socialNetwork)){
                updatedItems = links.map(link => {
                    if(link.name === socialNetwork){
                        return {
                            ...link,
                     
                            enabled: true,
                            id
                        }
                    }else{
                        return link
                    }})}
        }else{
            const indexToUpdate = links.findIndex(link => link.name === socialNetwork)
            updatedItems = links.map(link => {
                if(link.name === socialNetwork){
                    return {
                        ...link,
                        id:0,
                        enabled: false
                    }
                }else if (link.id > indexToUpdate && (indexToUpdate !== 0 && link.id ===1)){
                    return {
                        ...link,
                        id: link.id -1
                    }
                }else{
                    return link
                }
            }
            )
        }


        queryClient.setQueryData(['user'], (prevData: User) =>{
            return {
                ...prevData,
                links: JSON.stringify(updatedItems) //estos links son un arreglo
            }
        })
    }

    return(
        <div className="space-y-5">
            {devTreeLinks.map(item =>(
                <DevTreeInput
                    key={item.name}
                    //pasamos el item hacia el componente
                    item={item}
                    handleUrlChange = {handleUrlChange}
                    handleEnableLink = {handleEnableLink}
                />
            ))}
            <button 
                className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold"
                onClick={()=> mutate(queryClient.getQueryData(['user'])!)} //colocamos un callback para que espere por ese evento 
                > 
                Guardar cambios
            </button>
        </div>
    )
}