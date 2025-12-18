# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. Composition — A car has an engine; the engine is a part of the car, not a type of car.

2. Inheritance — A dog is an animal, so Dog can inherit from Animal.

3. Composition — A classroom has multiple students; students are contained within the classroom.

4. Inheritance — A rectangle is a type of shape, so it should extend Shape.

5. Composition — A computer has a CPU; the CPU is a component of the computer.

6. Inheritance — A manager is an employee, with additional responsibilities or behavior.

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

Polymorphism means that different objects can share the same method name but behave differently depending on the object’s type.
In the MediaItem example, Song, Podcast, and Audiobook all extend the MediaItem class, and they all have a play() method. Even though the method name is the same, each class has its own version of play(). When we call play() on a song, it includes the artist, when we call it on a podcast, it includes the host and episode number, and when we call it on an audiobook, it includes the author and narrator.
Polymorphism is useful because it lets us treat different objects the same way. For example, we can put a Song, Podcast, and Audiobook into one array and call play() on each item without worrying about what type it is. JavaScript automatically runs the correct play() method for each object. This makes the code cleaner, easier to read, and easier to add new media types later without changing existing code.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) Difference between an instance property and a static property
An instance property belongs to a specific object created from a class. Each time you create a new instance, it gets its own copy of that property. For example, if you have a Player class, each player would have their own name and score.
A static property belongs to the class itself, not to any one object. You access it directly on the class, and it is shared across all instances. You don’t need to create an object to use it.

b) When to use a static property or method
You would use a static property or method when the data or behavior is related to the class as a whole, not to one specific instance.
For example, if you had a Player class and wanted to keep track of how many players have been created, you could use a static property like Player.totalPlayers. Every time a new player is created, you increase this number. This wouldn’t make sense as an instance property, because the count doesn’t belong to one player — it belongs to the class.
Static methods are also useful for helper or utility functions, like a method that compares two players or validates data, where you don’t need a specific instance to call it.
