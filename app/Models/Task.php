<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = ['nama_tugas', 'mata_kuliah', 'deadline', 'status'];
}
