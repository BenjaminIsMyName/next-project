import { isLoggedInFunc } from "../../../util/authHelpers";
import { ObjectId } from "mongodb";

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    res.status(405).send({
      error: `deleteTopic is a DELETE request, not ${req.method}!`,
    });
    return;
  }

  // validate params ------------------------
  let { topicId } = req.body;

  if (!topicId) {
    res.status(406).send({
      error: `did not provide postId`,
    });
    return;
  }

  const { isLoggedIn, error, code, db, isAdmin } = await isLoggedInFunc(
    req,
    res
  );
  if (!isLoggedIn || !isAdmin) {
    res.status(code).send({ error });
    return;
  }

  try {
    // TODO: try to make one fetch instead of two, or at least use Promise.all
    await db.collection("topics").findOneAndDelete({ _id: new ObjectId(topicId) });
    // remove this topic from every post that contains this topic:
    await db
      .collection("posts")
      .updateMany(
        { topics: new ObjectId(topicId) },
        { $pull: { topics: new ObjectId(topicId) } }
      );
  } catch (err) {
    console.log(`error ${err}`);
    res.status(503).send({ error: `failed to delete topic from DB: ${err}` });
    return;
  }

  res.status(204).end();
}
