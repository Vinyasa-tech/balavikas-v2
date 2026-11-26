
import React, { useEffect, useRef, useState } from "react";

import ClassHeader from "@/components/admin/class/ClassHeader";
import ClassForm from "@/components/admin/class/ClassForm";
import ClassList from "@/components/admin/class/ClassList";

import {
  getClasses,
  addClass,
  updateClass,
  deleteClass,
} from "@/services/classApi";

interface ClassItem {
  id: string;
  class_name: string;
}

const Class: React.FC = () => {
  const [className, setClassName] = useState("");
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const classPageRef = useRef<HTMLDivElement>(null);

  // Fetch all classes
  const fetchClasses = async () => {
    try {
      const res = await getClasses();

      setClasses(
        Array.isArray(res.data) ? res.data : []
      );
    } catch (error) {
      console.error("Error fetching classes:", error);
      setClasses([]);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Reset form
  const handleReset = () => {
    setClassName("");
    setIsEditing(false);
    setEditingId(null);
  };

  // Save or update class
  const handleSave = async () => {
    try {
      if (!className.trim()) {
        alert("Class Name is required");
        return;
      }

      const data = {
        className: className.trim(),
      };

      if (isEditing && editingId) {
        await updateClass(editingId, data);
        alert("Class Updated Successfully");
      } else {
        await addClass(data);
        alert("Class Added Successfully");
      }

      await fetchClasses();
      handleReset();

    } catch (error: any) {
      console.error("Error saving class:", error);
      alert(
        error?.response?.data?.message || "Save Failed"
      );
    }
  };

  // Edit class
  const handleEdit = (classItem: ClassItem) => {
    setClassName(classItem.class_name || "");
    setEditingId(classItem.id);
    setIsEditing(true);

    setTimeout(() => {
      classPageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Delete class
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this class?"
    );

    if (!confirmDelete) return;

    try {
      await deleteClass(id);
      await fetchClasses();

      if (editingId === id) {
        handleReset();
      }

      alert("Class Deleted Successfully");

    } catch (error) {
      console.error("Error deleting class:", error);
      alert("Delete Failed");
    }
  };

  return (
    <div
      ref={classPageRef}
      className="space-y-6 p-6"
    >
      <ClassHeader />

      <ClassForm
        className={className}
        isEditing={isEditing}
        onChange={setClassName}
        onReset={handleReset}
        onSave={handleSave}
      />

      <ClassList
        classes={classes}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Class;
