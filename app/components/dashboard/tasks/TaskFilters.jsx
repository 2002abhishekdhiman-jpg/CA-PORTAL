import React from "react";

export const TaskFilters = ({
  priority,
  setPriority,
  category,
  setCategory
}) => {


  return (

    <div className="flex gap-3">

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="px-3 py-2 rounded-lg border"
      >

        <option value="All">
          All Priority
        </option>

        <option value="High">
          High
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="Low">
          Low
        </option>

      </select>



      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-3 py-2 rounded-lg border"
      >

        <option value="All">
          All Category
        </option>

        <option value="GST">
          GST
        </option>

        <option value="ITR">
          ITR
        </option>

        <option value="Audit">
          Audit
        </option>

      </select>


    </div>

  )

}