function vecMatMul4x4(v, m){
  let tmp = [0.0, 0.0, 0.0, 0.0];
  tmp[0] = v[0]*m[0][0] + v[1]*m[0][1] + v[2]*m[0][2] + v[3]*m[0][3];
  tmp[1] = v[0]*m[1][0] + v[1]*m[1][1] + v[2]*m[1][2] + v[3]*m[1][3];
  tmp[2] = v[0]*m[2][0] + v[1]*m[2][1] + v[2]*m[2][2] + v[3]*m[2][3];
  tmp[3] = v[0]*m[3][0] + v[1]*m[3][1] + v[2]*m[3][2] + v[3]*m[3][3];
  return tmp;
}

function vecMatMul3x3(v, m){
  let tmp = [0.0, 0.0, 0.0];
  
  tmp[0] = v[0]*m[0][0] + v[1]*m[0][1] + v[2]*m[0][2];
  tmp[1] = v[0]*m[1][0] + v[1]*m[1][1] + v[2]*m[1][2];
  tmp[2] = v[0]*m[2][0] + v[1]*m[2][1] + v[2]*m[2][2];
  
  return tmp;
}

function matMul3x3(a, b) {
  let result = [];
  for (let i = 0; i < 3; i++) {
    result[i] = [];
    for (let j = 0; j < 3; j++) {
      result[i][j] = a[i][0]*b[0][j] + a[i][1]*b[1][j] + a[i][2]*b[2][j];
    }
  }
  return result;
}
function dotProd(a,b)
{
  return a[0]*b[0] + a[1]*b[1] + a[2] * b[2];
}
function crossProd(a,b)
{
  let ans = [];
  ans.push(a[1]*b[2] - a[2]*b[1]);
  ans.push(a[2]*b[0] - a[0]*b[2]);
  ans.push(a[0]*b[1] - a[1]*b[0]);
  return ans;
}
function vectorLength(v)
{
  return Math.sqrt(dotProd(v,v));
}
function vectorNormalize(v)
{
  let len = vectorLength(v);
  return [v[0]/len, v[1]/len, v[2]/len];
}

function projectOnAxis(v, axis)
{
  let min = dotProd(v[0], axis);
  let max = min;
  for(let i = 1; i < v.length; i++)
  {
    let p = dotProd(v[i], axis);
    if(p < min) min = p;
    if(p > max) max = p;
  }
  return [min,max];
}





var allObjects = [];

class Object3D {
  constructor(rotation, rotationSpeed, midPoint, height, width, depth) 
  {
    let vertices = [];
    vertices.push([-width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
    vertices.push([ width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
    vertices.push([ width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
    vertices.push([-width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
    
    vertices.push([-width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
    vertices.push([ width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
    vertices.push([ width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);
    vertices.push([-width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);

    let faces = [];
    faces.push([vertices[0], vertices[1], vertices[2], vertices[3]]); //  front
    faces.push([vertices[4], vertices[5], vertices[6], vertices[7]]); // back
    faces.push([vertices[4], vertices[5], vertices[1], vertices[0]]); // top
    faces.push([vertices[3], vertices[2], vertices[6], vertices[7]]); // bottom
    faces.push([vertices[4], vertices[0], vertices[3], vertices[7]]); // left
    faces.push([vertices[1], vertices[5], vertices[6], vertices[2]]); // right

    this.vertices = vertices;
    this.faces = faces;
    this.rotation = rotation;
    this.rotationSpeed = rotationSpeed;
    this.midPoint = midPoint;
    this.width = width;
    this.height = height;
    this.depth = depth;

    this.minPoint = [-width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]];
    this.maxPoint = [ width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]];
  }
  
  move(displacement) 
  {
    let vertices = [];
    let width = this.width;
    let height = this.height;
    let depth = this.depth;
    this.midPoint[0] += displacement[0];
    this.midPoint[1] += displacement[1];
    this.midPoint[2] += displacement[2]; 
    let midPoint = this.midPoint;

      vertices.push([-width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([ width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([ width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([-width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
      
      vertices.push([-width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([ width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([ width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([-width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);

      let faces = [];
      faces.push([vertices[0], vertices[1], vertices[2], vertices[3]]); //  front
      faces.push([vertices[4], vertices[5], vertices[6], vertices[7]]); // back
      faces.push([vertices[4], vertices[5], vertices[1], vertices[0]]); // top
      faces.push([vertices[3], vertices[2], vertices[6], vertices[7]]); // bottom
      faces.push([vertices[4], vertices[0], vertices[3], vertices[7]]); // left
      faces.push([vertices[1], vertices[5], vertices[6], vertices[2]]); // right

      this.vertices = vertices;
      this.faces = faces;

  }
  moveTo(position)
  {
    let vertices = [];
    let width = this.width;
    let height = this.height;
    let depth = this.depth;
    this.midPoint = position;
    let midPoint = this.midPoint;

      vertices.push([-width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([ width + midPoint[0], -height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([ width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
      vertices.push([-width + midPoint[0],  height + midPoint[1],  depth + midPoint[2]]); 
      
      vertices.push([-width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([ width + midPoint[0], -height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([ width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);
      vertices.push([-width + midPoint[0],  height + midPoint[1], -depth + midPoint[2]]);

      let faces = [];
      faces.push([vertices[0], vertices[1], vertices[2], vertices[3]]); //  front
      faces.push([vertices[4], vertices[5], vertices[6], vertices[7]]); // back
      faces.push([vertices[4], vertices[5], vertices[1], vertices[0]]); // top
      faces.push([vertices[3], vertices[2], vertices[6], vertices[7]]); // bottom
      faces.push([vertices[4], vertices[0], vertices[3], vertices[7]]); // left
      faces.push([vertices[1], vertices[5], vertices[6], vertices[2]]); // right

      this.vertices = vertices;
      this.faces = faces;
  }
  getRotatedVerticies()
  {
    let sinY = sin(this.rotation[1]);
    let cosY = cos(this.rotation[1]);
    
    let rotYMat = [];
    let rotXMat = [];
    let rotZMat = [];

    rotYMat.push([cosY, 0.0, -sinY]);
    rotYMat.push([0.0, 1.0, 0.0]);
    rotYMat.push([sinY, 0.0, cosY]);

    let sinX = sin(this.rotation[0]);
    let cosX = cos(this.rotation[0]);

    rotXMat.push([1.0, 0.0, 0.0]);
    rotXMat.push([0.0,cosX, sinX]);
    rotXMat.push([0.0, -sinX, cosX]);

    let sinZ = sin(this.rotation[2]);
    let cosZ = cos(this.rotation[2]);

    rotZMat.push([cosZ, sinZ, 0.0]);
    rotZMat.push([-sinZ, cosZ, 0]);
    rotZMat.push([0.0, 0.0, 1.0]);

    let ans = [];

    for(let f of this.faces) {
      for(let v of f) 
      {
        let temp = [...v];
        let rotVertex = vecMatMul3x3(temp, rotYMat);
        rotVertex = vecMatMul3x3(rotVertex, rotXMat);
        rotVertex = vecMatMul3x3(rotVertex, rotZMat);
        ans.push(rotVertex);
      }
    }
    return ans;
  }

  findEdgeCoords()
  {
    let minX = Infinity;
    let minY = Infinity;
    let minZ = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;
    let verticies = this.vertices;

    for(let i = 0; i < verticies.length; i++)
    {
      minX = min(minX, verticies[i][0]);
      minY = min(minY, verticies[i][1]);
      minZ = min(minZ, verticies[i][2]);
      maxX = max(maxX, verticies[i][0]);
      maxY = max(maxY, verticies[i][1]);
      maxZ = max(maxZ, verticies[i][2]);
    }
    let corner1 = [minX, minY, minZ];
    let corner2 = [maxX, maxY, maxZ];


    return [corner1, corner2];
  }
  updateMinMaxPoint()
  {
    let sinY = sin(this.rotation[1]);
    let cosY = cos(this.rotation[1]);
    
    let rotYMat = [];
    let rotXMat = [];
    let rotZMat = [];

    rotYMat.push([cosY, 0.0, -sinY]);
    rotYMat.push([0.0, 1.0, 0.0]);
    rotYMat.push([sinY, 0.0, cosY]);

    let sinX = sin(this.rotation[0]);
    let cosX = cos(this.rotation[0]);

    rotXMat.push([1.0, 0.0, 0.0]);
    rotXMat.push([0.0,cosX, sinX]);
    rotXMat.push([0.0, -sinX, cosX]);

    let sinZ = sin(this.rotation[2]);
    let cosZ = cos(this.rotation[2]);

    rotZMat.push([cosZ, sinZ, 0.0]);
    rotZMat.push([-sinZ, cosZ, 0]);
    rotZMat.push([0.0, 0.0, 1.0]);
    
    let edgeCords = this.findEdgeCoords()
    let minTemp = edgeCords[0];
    let maxTemp = edgeCords[1];

    minTemp = vecMatMul3x3(minTemp, rotYMat);
    minTemp = vecMatMul3x3(minTemp, rotXMat);
    minTemp = vecMatMul3x3(minTemp, rotZMat);

    maxTemp = vecMatMul3x3(maxTemp, rotYMat);
    maxTemp = vecMatMul3x3(maxTemp, rotXMat);
    maxTemp = vecMatMul3x3(maxTemp, rotZMat);

    this.maxPoint = maxTemp;
    this.minPoint = minTemp;
  }
  getFaceNormals()
  {
    if(this.lastCalculatedNormalRotation == this.rotation) return this.faceNormals; 
    let normals = [];
    for(let face of this.faces)
    {
      let v1 = face[0];
      let v2 = face[1];
      let v3 = face[2];

      let sinY = sin(this.rotation[1]);
      let cosY = cos(this.rotation[1]);
      
      let rotYMat = [];
      let rotXMat = [];
      let rotZMat = [];

      rotYMat.push([cosY, 0.0, -sinY]);
      rotYMat.push([0.0, 1.0, 0.0]);
      rotYMat.push([sinY, 0.0, cosY]);

      let sinX = sin(this.rotation[0]);
      let cosX = cos(this.rotation[0]);

      rotXMat.push([1.0, 0.0, 0.0]);
      rotXMat.push([0.0,cosX, sinX]);
      rotXMat.push([0.0, -sinX, cosX]);

      let sinZ = sin(this.rotation[2]);
      let cosZ = cos(this.rotation[2]);

      rotZMat.push([cosZ, sinZ, 0.0]);
      rotZMat.push([-sinZ, cosZ, 0]);
      rotZMat.push([0.0, 0.0, 1.0]);

      v1 = vecMatMul3x3(v1, rotYMat);
      v1 = vecMatMul3x3(v1, rotXMat);
      v1 = vecMatMul3x3(v1, rotZMat);
      
      v2 = vecMatMul3x3(v2, rotYMat);
      v2 = vecMatMul3x3(v2, rotXMat);
      v2 = vecMatMul3x3(v2, rotZMat);

      v3 = vecMatMul3x3(v3, rotYMat);
      v3 = vecMatMul3x3(v3, rotXMat);
      v3 = vecMatMul3x3(v3, rotZMat);

      let e1 = subtractArr(v2,v1);
      
      let e2 = subtractArr(v3,v1);

      let vector1 = createVector(e1[0], e1[1], e1[2]);
      let vector2 = createVector(e2[0], e2[1], e2[2]);
      let crossProd = p5.Vector.cross(vector1, vector2);
      
      crossProd.normalize();

      let ans = [crossProd.x, crossProd.y, crossProd.z];

      normals.push(ans);
    }
    this.faceNormals = normals;
    this.lastCalculatedNormalRotation = this.rotation;
    return normals;
  }
  getEdgeDirections()
  {
    let edges = [];
    for(let face of this.faces)
    {
      for(let i = 0; i < face.length; i++)
      {
        let vert0 = face[i];
        let vert1 = face[(i + 1) % face.length];
        let edg = subtractArr(vert1, vert0);
        edges.push(vectorNormalize(edg));
      }
    }
    return edges;
  }
}
function getCrossAxesOfEdges(edgesA, edgesB)
{
  let axes = [];
  for(let eA of edgesA)
  {
    for(let eB of edgesB)
    {
      let axis = crossProd(eA, eB);
      if(vectorLength(axis) > 1e-6)
      {
        axes.push(vectorNormalize(axis));
      }
    }
    return axes;
  }
}

function intervalsOverlap(intervalA, intervalB)
{
  return !(intervalA[1] < intervalB[0] || intervalB[1] < intervalA[0]);
}

function satCollision(objA, objB)
{
  let axes = [];
  axes.push(...objA.getFaceNormals());
  axes.push(...objB.getFaceNormals());
  axes.push(...getCrossAxesOfEdges(objA.getEdgeDirections(), objB.getEdgeDirections()));

  for(let axis of axes)
  {
    let projA = projectOnAxis(objA.getRotatedVerticies(), axis);
    let projB = projectOnAxis(objB.getRotatedVerticies(), axis);

    if(!intervalsOverlap(projA, projB))
    {
      return false;
    }
  }

  return true;
}

function subtractArr(a,b)
{
  let t = [];
  for(let i = 0; i < a.length; i++)
  {
    t.push(a[i] - b[i]);
  }
  return t;
}

let faces;
let faces1;
let projMatrix;

let camZ;
let camX;
let camY;

var camYaw = 0.0;
var camPitch = 0.0;

let time = 0.0;

let angleY;
function setup() {
  createCanvas(800, 800);

  let cube = new Object3D([45.0,45.0,45.0], [0.0,0.0,0.0], [0.0,0.0,0.0], 50 , -50, 50);
  let cube1 = new Object3D([0.0,45.0,0.0], [0.0,0.01,0.0], [0.0,-175.0,0.0], 100 , 100, 100);
  let cube2 = new Object3D([0.0,0.0,0.0], [0.0,0.0,0.0], [300,50,0.0], 25, 100, 25);
  let cube3 = new Object3D([0.0,0.0,0.0], [0.0,0.0,0.0], [-300,50,0.0], 75, -100, 75);

  let min = new Object3D([0.0,0.0,0.0], [0.0,0.0,0.0], cube1.findEdgeCoords()[0], 10, 10, 10);
  let max = new Object3D([0.0,0.0,0.0], [0.0,0.0,0.0], cube1.findEdgeCoords()[1], 10, 10, 10);
  allObjects.push(cube1);
  allObjects.push(cube);
  allObjects.push(cube2);
  allObjects.push(cube3);
  allObjects.push(min);
  allObjects.push(max);
  


  projMatrix = [];
  projMatrix.push([1.0, 0.0, 0.0, 0.0]);
  projMatrix.push([0.0, 1.0, 0.0, 0.0]);
  projMatrix.push([0.0, 0.0, 1.0, 0.0]);
  projMatrix.push([0.0, 0.0, 0.0, 1.0]);

  let fov = .5 / tan(PI/6.0);  
  let aspectRatio = width / height;
  camZ = 200.0;
  camX = 0.0;
  camY = 0.0;
  let nearPlane = camZ / 10.0;
  let farPlane = camZ * 10.0;

  projMatrix[0][0] = fov * aspectRatio;
  projMatrix[1][1] = fov;
  projMatrix[2][2] = -(farPlane + nearPlane)/(farPlane - nearPlane);
  projMatrix[2][3] = -2*(farPlane*nearPlane)/(farPlane - nearPlane);
  projMatrix[3][2] = 1.0;
  projMatrix[3][3] = 0.0;

  angleY = 0.0; 
}

  let wKeyDown;
  let sKeyDown;
  let aKeyDown;
  let dKeyDown;

  let lArrowKeyDown;
  let rArrowKeyDown;
  let uArrowKeyDown;
  let dArrowKeyDown;

  let spaceDown;

  let isJumping;
  let jumpheight = 40;
  let jumpReachedTop = false;

function draw() {
  allObjects[0].getFaceNormals();
  allObjects[0].updateMinMaxPoint();
  allObjects[4].moveTo(allObjects[0].minPoint);
  allObjects[5].moveTo(allObjects[0].maxPoint);

  camPitch = constrain(camPitch, -PI/2 + 0.01, PI/2 - 0.01);
  time += deltaTime / 1000.0;
  background(220);
  noFill();
  stroke(0, 0, 0);

  for(let obj of allObjects) {
    if(satCollision(allObjects[1], allObjects[3])) {
      console.log("COLLISION");
    }

    faces = obj.faces;
    let rotYMat = [];
    let rotXMat = [];
    let rotZMat = [];

    let camRotMatYaw = [];
    let camRotMatPitch = [];
    obj.rotation[1] += obj.rotationSpeed[1];
    obj.rotation[0] += obj.rotationSpeed[0];
    obj.rotation[2] += obj.rotationSpeed[2];

    let sinY = sin(obj.rotation[1]);
    let cosY = cos(obj.rotation[1]);
    
    rotYMat.push([cosY, 0.0, -sinY]);
    rotYMat.push([0.0, 1.0, 0.0]);
    rotYMat.push([sinY, 0.0, cosY]);

    let sinX = sin(obj.rotation[0]);
    let cosX = cos(obj.rotation[0]);

    rotXMat.push([1.0, 0.0, 0.0]);
    rotXMat.push([0.0,cosX, sinX]);
    rotXMat.push([0.0, -sinX, cosX]);

    let sinZ = sin(obj.rotation[2]);
    let cosZ = cos(obj.rotation[2]);

    rotZMat.push([cosZ, sinZ, 0.0]);
    rotZMat.push([-sinZ, cosZ, 0]);
    rotZMat.push([0.0, 0.0, 1.0]);

    var cosYaw = cos(-camYaw); // inverse rotation
    var sinYaw = sin(-camYaw);

    var cosPitch = cos(-camPitch);
    var sinPitch = sin(-camPitch);

    camRotMatYaw = [
      [cosYaw, 0.0, -sinYaw],
      [0.0,    1.0,  0.0   ],
      [sinYaw, 0.0,  cosYaw]
    ];

    camRotMatPitch = [
      [1.0,      0.0,       0.0     ],
      [0.0, cosPitch, -sinPitch],
      [0.0, sinPitch, cosPitch]
    ]


    for(let face of faces) {
      beginShape();
      for(let vert of face)
      {
        let temp = [...vert];

        let rotVertex = vecMatMul3x3(temp, rotYMat);
        rotVertex = vecMatMul3x3(rotVertex, rotXMat);
        rotVertex = vecMatMul3x3(rotVertex, rotZMat);

        rotVertex[2]+= camZ;
        rotVertex[0]+= camX;
        rotVertex[1]+= camY;
        rotVertex = vecMatMul3x3(rotVertex, camRotMatYaw);
        rotVertex = vecMatMul3x3(rotVertex, camRotMatPitch);


        let projVert = vecMatMul4x4(rotVertex.concat(1.0), projMatrix);
        let x = projVert[0];
        let y = projVert[1];
        let w = projVert[3];
        if(w > 0)
        {
          x/=w;
          y/=w;
        }

        x+=1;
        x*= 0.5 * width;

        y+=1;
        y*= 0.5 * height;

        vertex(x, y);
      }

      endShape(CLOSE);  
    }
  }

  for(let i = 0; i < allObjects.length; i++)
  {
    for(let j = i + 1; j < allObjects.length; j++)
    {
    }
  }
  if(wKeyDown) {
    camZ -= 2.0 * cosYaw;
    camX -= 2.0 * sinYaw;
    allObjects[3].move([0.01, 0.0, 0.0]);
  }
  if(sKeyDown) {
    camZ += 2.0 * cosYaw;
    camX += 2.0 * sinYaw;
  }
  if(aKeyDown) {
    camX += 2.0 * cosYaw;
    camZ += 2.0 * -sinYaw;
  }
  if(dKeyDown) {
    camX -= 2.0 * cosYaw;
    camZ -= 2.0 * -sinYaw;
  }

  if(lArrowKeyDown)
  {
    allObjects[3].move([-1, 0.0, 0.0]);
  }
  if(rArrowKeyDown)
  {
    allObjects[3].move([1, 0.0, 0.0]);
  }
  if(uArrowKeyDown)
  {
    allObjects[3].move([0.0, 0.0, -1]);
  }
  if(dArrowKeyDown)
  {
    allObjects[3].move([0.0, 0.0, 1]);
  }

  if(spaceDown) isJumping = true;

  if(isJumping) {
    if(camY > jumpheight * 0.99) jumpReachedTop = true;
    if(!jumpReachedTop) camY = camY + (jumpheight - camY) * 0.15;
    else camY = camY + (0 - camY) * 0.2;
    if(jumpReachedTop && camY < 0.01) 
      {
        isJumping = false;
        jumpReachedTop = false;
      }
  }
}
function keyPressed() {
  if(key == ESCAPE)
  {
    pointerLocked = false;
  }
  switch (key)
  {
    case 'w': wKeyDown = true; break;
    case 's': sKeyDown = true; break;
    case 'a': aKeyDown = true; break;
    case 'd': dKeyDown = true; break;
    case 'c' : pointerLocked = true; requestPointerLock(); break;

    case 'ArrowLeft': lArrowKeyDown = true; break;
    case 'ArrowRight': rArrowKeyDown = true; break;
    case 'ArrowUp': uArrowKeyDown = true; break;
    case 'ArrowDown': dArrowKeyDown = true; break;
  }
  if(keyCode == 32) spaceDown = true;
  jumpStartTime = time;
  
  
}
function keyReleased() {

  switch (key)
  {
    case 'w': wKeyDown = false; break;
    case 's': sKeyDown = false; break;
    case 'a': aKeyDown = false; break;
    case 'd': dKeyDown = false; break;

    case 'ArrowLeft': lArrowKeyDown = false; break;
    case 'ArrowRight': rArrowKeyDown = false; break;
    case 'ArrowUp': uArrowKeyDown = false; break;
    case 'ArrowDown': dArrowKeyDown = false; break;
  }
  if(keyCode == 32) spaceDown = false;

}
let pointerLocked = false;
function mouseMoved() {
  if(!pointerLocked) return;
  camYaw -= movedX/500;
  camPitch -= movedY/500;
}

  // Draws a 3D point with [x, y, z] coordinates to the screen
  function draw3DPoint(point) {
    let x = point[0];
    let y = point[1];
    let z = point[2];

    // Camera translation
    let camPoint = [x + camX, y + camY, z + camZ];

    // Camera rotation (Yaw then Pitch)
    var cosYaw = cos(-camYaw);
    var sinYaw = sin(-camYaw);
    var cosPitch = cos(-camPitch);
    var sinPitch = sin(-camPitch);
    let camRotMatYaw = [
      [cosYaw, 0.0, -sinYaw],
      [0.0,    1.0,  0.0   ],
      [sinYaw, 0.0,  cosYaw]
    ];
    let camRotMatPitch = [
      [1.0,      0.0,       0.0     ],
      [0.0, cosPitch, -sinPitch],
      [0.0, sinPitch, cosPitch]
    ];
    let rotated = vecMatMul3x3(camPoint, camRotMatYaw);
    rotated = vecMatMul3x3(rotated, camRotMatPitch);

    // Projection
    let projVert = vecMatMul4x4(rotated.concat(1.0), projMatrix);
    let px = projVert[0];
    let py = projVert[1];
    let pw = projVert[3];
    if (pw > 0) {
      px /= pw;
      py /= pw;
    }
    px += 1;
    px *= 0.5 * width;
    py += 1;
    py *= 0.5 * height;

    // Draw the point
    fill(255,0,0);
    noStroke();
    ellipse(px, py, 8, 8);
  }