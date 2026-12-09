'use client'

import SelectInput from "@/components/common/SelectInput"
import TextField from "@/components/common/TextField"
import { useRouter } from "next/navigation"
import debounce from "debounce"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ICandidateFilter } from "@/types/candidate"


interface Props {
    searchParams: ICandidateFilter,
    jobTypes: Record<string, string>[]
    departments: Record<string, string>[]
    locations: Record<string, string>[]
    statuses: Record<string, string>[]
}

export default function CandidateFilter({searchParams, jobTypes, departments, locations, statuses}: Props) {
    const router = useRouter()
    const {
        department,
        location,
        position,
        status
    } = searchParams
    const [name, setName] = useState(searchParams.name ?? "")

    
    function reload(query: ICandidateFilter) {
        const newQuery: ICandidateFilter = {
            ...query,
            page: 1,
          }
        
        const params = new URLSearchParams(
            Object.entries(newQuery).filter(([_, v])=> !!v)
        )
        router.push(`/jobs?${params}`)
    }
    function onChangeFilter(field: keyof ICandidateFilter, value: string) {
        const newParams = {...searchParams, [field]: value}
        if(searchParams[field] != value) {
            reload(newParams)
        }
    }
    const onChangeName = debounce((value) => onChangeFilter ('name', value), 1000)
    
    return (
        <Card >
            <CardContent className="flex justify-between gap-4">
                <TextField value={name ?? ''} placeholder="e.g. John Doe" label="Name" onChange={({target:{value}})=> {setName(value); onChangeName(value)}}/>
                <SelectInput value={department ?? ''} items={departments} label="Department" onValueChange={(value) => onChangeFilter ('department', value)} clearable/>
                <SelectInput value={location ?? ''} items={locations} label="Location" onValueChange={(value) => onChangeFilter ('location', value)} clearable/>
                <SelectInput value={position ?? ''}  items={jobTypes} label="Job Type" onValueChange={(value) => onChangeFilter ('position', value)} clearable/>
                <SelectInput value={status ?? ''} items={ statuses} label="Status" onValueChange={(value) => onChangeFilter ('status', value)} clearable/>
            </CardContent>
        </Card>
    )
}