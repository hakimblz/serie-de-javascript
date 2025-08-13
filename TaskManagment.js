
class TeamMember {
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }
}


class Task {
  constructor(title, type, assignee) {
    this.title = title;
    this.type = type; // bug, feature, documentation
    this.assignee = assignee;
    this.status = "En cours";
  }

  updateStatus(newStatus) {
    this.status = newStatus;
  }
}


class TaskManagementSystem {
  constructor() {
    this.tasks = [];
    this.teamMembers = [];
  }

  addTeamMember(member) {
    this.teamMembers.push(member);
  }

  addTask(task) {
    this.tasks.push(task);
  }

  deleteTask(title) {
    this.tasks = this.tasks.filter(task => task.title !== title);
  }

  getTasksByStatus(status) {
    return this.tasks.filter(task => task.status === status);
  }

  getAnalytics() {
    const total = this.tasks.length;
    const completed = this.getTasksByStatus("Terminé").length;
    return {
      totalTasks: total,
      completedTasks: completed,
      productivity: `${((completed / total) * 100)}%`
    };
  }

//  
//   saveData() {
//     localStorage.setItem('tasks', JSON.stringify(this.tasks));
//     localStorage.setItem('teamMembers', JSON.stringify(this.teamMembers));
//   }

//   loadData() {
//     this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
//     this.teamMembers = JSON.parse(localStorage.getItem('teamMembers')) || [];
//   }
}


const system = new TaskManagementSystem();


system.addTeamMember(new TeamMember("Alice", "Développeuse"));
system.addTeamMember(new TeamMember("Bob", "Testeur"));


system.addTask(new Task("Corriger bug API", "bug", "Alice"));
system.addTask(new Task("Créer nouvelle fonctionnalité", "feature", "Bob"));


system.tasks[0].updateStatus("Terminé");


console.log(system.getAnalytics());

// // Sauvegarder les données
// system.saveData();
