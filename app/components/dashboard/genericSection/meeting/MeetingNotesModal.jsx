"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/app/components/dashboard/Modal";

const MeetingNotesModal = ({
  isOpen,
  onClose,
  meeting,
  onUpdate,
}) => {

  const [discussionNotes, setDiscussionNotes] = useState("");
  const [actionItems, setActionItems] = useState([]);
  const [followUpDate, setFollowUpDate] = useState("");

  useEffect(() => {
    if (meeting) {
      setDiscussionNotes(
        meeting.mom?.discussionNotes || ""
      );

      setActionItems(
        meeting.mom?.actionItems || []
      );

      setFollowUpDate(
        meeting.mom?.followUpDate || ""
      );
    }
  }, [meeting]);

  const addActionItem = () => {
    setActionItems([
      ...actionItems,
      {
        task: "",
        assignedTo: "",
        dueDate: "",
        status: "Pending",
      },
    ]);
  };
  const updateActionItem = (
    index,
    field,
    value
  ) => {
    const updated = [...actionItems];
    updated[index][field] = value;
    setActionItems(updated);
  };
  const removeActionItem = (index) => {
    setActionItems(
      actionItems.filter(
        (_, i) => i !== index
      )
    );
  };
  const handleSave = () => {
    onUpdate(
      meeting.id,
      {
        mom:{
          discussionNotes,
          actionItems,
          followUpDate,
        }
      }
    );
    onClose();
  };
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Meeting Minutes (MOM)"
      maxWidth="4xl">
      <div className="space-y-5 max-h-[75vh] overflow-y-auto">
        {/* Discussion Notes */}
        <div>
          <label className="block text-sm font-semibold mb-2">
            Discussion Notes
          </label>
          <textarea
            value={discussionNotes}
            onChange={(e)=>
              setDiscussionNotes(
                e.target.value
              )
            }
            rows={5}
            placeholder="Write meeting discussion summary..."
            className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-black border border-slate-300 dark:border-slate-700"/>
        </div>
        {/* Action Items */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="font-semibold">Action Items</label>
            <button
              type="button"
              onClick={addActionItem}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">+ Add Item</button>
          </div>
          <div className="space-y-3">
          {
            actionItems.map(
              (item,index)=>(
              <div
                key={index}
                className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 space-y-3">
                <input
                  value={item.task}
                  onChange={(e)=>
                    updateActionItem(
                      index,
                      "task",
                      e.target.value
                    )
                  }
                  placeholder="Action Task"
                  className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-black"/>
                <input
                  value={item.assignedTo}
                  onChange={(e)=>
                    updateActionItem(
                      index,
                      "assignedTo",
                      e.target.value
                    )
                  }
                  placeholder="Assigned To"
                  className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-black"/>
                <input
                  type="date"
                  value={item.dueDate}
                  onChange={(e)=>
                    updateActionItem(
                      index,
                      "dueDate",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-black"/>
                <button
                  type="button"
                  onClick={()=>
                    removeActionItem(index)
                  }
                  className="text-red-600 text-sm">Remove</button>
              </div>
              )
            )
          }
          </div>
        </div>
        {/* Follow Up Date */}
        <div>
          <label className="block text-sm font-semibold mb-2">Follow-up Date</label>
          <input
            type="date"
            value={followUpDate}
            onChange={(e)=>
              setFollowUpDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-black"/>
        </div>
        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border">Cancel</button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white">Save MOM</button>
        </div>
      </div>
    </Modal>
  );
};
export default MeetingNotesModal;