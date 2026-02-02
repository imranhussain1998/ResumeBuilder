import { Plus, Trash2 } from 'lucide-react';
import React from 'react'

const ProjectForm = ({ data, onChange }) => {

     const addProject = () => {
        const newProject = {
       name: "",
       type: "",
       description: "",
       project_link: "",
       github_link: "",
       };
       onChange([...data,newProject])
    }

    const removeProject = (index) => {
        const update = data.filter((_,i) => i !== index)
        onChange(update)
    }

     const updateProject = (index, field, value) => {
        const update = [...data];
        update[index] = {...update[index] , [field]: value}
        onChange(update)
    }
  return (
     <div className='space-y-6'>
    
             <div className='flex items-center justify-between'>
        <div>
        <h3 className='flex items-center gap-2text-lg font-semibold
         text-gray-900'> Projects</h3>
        <p className='text-sm text-gray-500'>Add your Projects</p>
        </div>
        <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 
        rounded-lg hover:bg-green-200 transition-colors '>
          <Plus className="size-4"/>Add Project
        </button>
       </div>
          
                <div className='space-y-4 mt-6'>
                    { data.map((project,index) =>(
                        <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                            <div className='flex justify-between items-start'>
                                <h4>Project #{index + 1}</h4>
                                <button onClick={() => removeProject(index)}
                                    className='text-red-500 hover:text-red-700 transition-colors'>
                                        <Trash2 className='size-4' />
                                    </button>
                            </div>
                            <div className='grid gap-3'>

                                <input value={project.name || ""} onChange={(e)=> updateProject(index,"name" , e.target.value)}
                                type="text" placeholder='Project name' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />

                                <input value={project.type || ""} onChange={(e)=> updateProject(index,"type" , e.target.value)}
                                type="text" placeholder='Project type' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />

                                <input value={project.project_link || ""} onChange={(e)=> updateProject(index,"project_link" , e.target.value)}
                                type="url" placeholder='Project link (https://...)' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />

                                <input value={project.github_link || ""} onChange={(e)=> updateProject(index,"github_link" , e.target.value)}
                                type="url" placeholder='GitHub link (https://github.com/...)' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />

                                 <textarea rows={4} value={project.description || ""} onChange={(e)=> updateProject(index,"description" , e.target.value)}
                                placeholder='Describe your project...' className='w-full px-3 py-2 text-sm border border-gray-300 rounded-lg resize-none' />
                                </div>


                        

                                   
                        </div>
                    ))}

                </div>
             
          </div> 
  )
}

export default ProjectForm
